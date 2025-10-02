import { inject, Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  query,
  where,
  limit,
  startAfter,
  onSnapshot,
  QueryConstraint,
  DocumentData,
  DocumentSnapshot,
  QueryDocumentSnapshot,
  WithFieldValue,
  WhereFilterOp,
  OrderByDirection,
  orderBy
} from '@angular/fire/firestore';
import { WithId } from '../models/interfaces/firebase';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {

  private firestore = inject(Firestore);

  /**
   * Realiza una búsqueda en Firestore aplicando filtros en un campo específico.
   *
   * @template T Tipo de los datos que se esperan recibir.
   * @param {string} collectionName Nombre de la colección a consultar.
   * @param {string} field Campo sobre el cual se aplicará la búsqueda.
   * @param {string} searchTerm Texto a buscar.
   * @param {number} [limitResults=10] Límite de resultados opcional.
   * @returns {Promise<T[]>} Promesa que resuelve con un array de documentos coincidentes.
   */
  search<T extends DocumentData>(collectionName: string, field: string, searchTerm: string, limitResults: number = 10): Promise<T[]> {
    return new Promise((resolve, reject) => {
      const collectionRef = collection(this.firestore, collectionName);

      // Si no hay término de búsqueda, devolver lista vacía
      if (!searchTerm.trim()) {
        resolve([]);
        return;
      }

      // Crear la consulta con filtro de búsqueda y ordenamiento
      const queryConstraints: QueryConstraint[] = [
        where(field, 'array-contains', searchTerm.toLowerCase()),
        limit(limitResults)
      ];

      const queryRef = query(collectionRef, ...queryConstraints);

      const unsubscribe = onSnapshot(queryRef, (querySnapshot) => {
          const items: T[] = [];
          querySnapshot.forEach((doc) => {
            items.push({
              id: doc.id,
              ...doc.data() as T,
            });
          });
          resolve(items);
          unsubscribe(); // Cancelar la suscripción después de recibir los datos
        },
        (error) => reject(error)
      );
    });
  }

  /**
   * Obtiene todos los documentos de una colección de Firestore aplicando filtros opcionales.
   * Retorna los datos mediante una Promesa y cancela la suscripción después de la primera carga.
   *
   * @template T Tipo de los datos que se esperan recibir.
   * @param {string} collectionName Nombre de la colección a consultar.
   * @param {Array<[string, WhereFilterOp, any]>} [wheres=[]] Filtros opcionales usando condiciones `where`.
   * @param {Array<[string, OrderByDirection]>} [orders=[]] Ordenamiento opcional de los documentos.
   * @returns {Promise<T[]>} Promesa que resuelve con un array de documentos de la colección.
   */
  list<T extends DocumentData>(collectionName: string, wheres: Array<[string, WhereFilterOp, any]> = [], orders: Array<[string, OrderByDirection]> = []): Promise<T[]> {
    return new Promise((resolve, reject) => {
      const collectionRef = collection(this.firestore, collectionName);
      const queryConstraints: QueryConstraint[] =  [
        ...wheres.map(([field, operator, value]) => where(field, operator, value)),
        ...orders.map(([field, direction]) => orderBy(field, direction))
      ];
      const queryRef = query(collectionRef, ...queryConstraints);

      const unsubscribe = onSnapshot(queryRef, (querySnapshot) => {
          const items: T[] = [];
          querySnapshot.forEach((doc) => {
            items.push({
              id: doc.id,
              ...doc.data() as T,
            });
          });
          resolve(items);
          unsubscribe(); // Importante: cancelamos la subscripción después de la primera respuesta
        },
        (error) => reject(error)
      );
    });
  }

  /**
   * Obtiene documentos de una colección de Firestore con paginación y filtros opcionales.
   * Retorna los datos mediante una Promesa junto con la referencia al último documento
   * para cargar la siguiente página.
   *
   * @template T Tipo de los datos que se esperan recibir.
   * @param {string} collectionName Nombre de la colección a consultar.
   * @param {number} pageSize Cantidad de documentos a traer por página.
   * @param {Array<[string, WhereFilterOp, any]>} [wheres=[]] Filtros opcionales usando condiciones `where`.
   * @param {Array<[string, OrderByDirection]>} [orders=[]] Ordenamiento opcional de los documentos.
   * @param {DocumentSnapshot<DocumentData>} [startAfterDocument] Documento a partir del cual continuar la paginación.
   * @returns {Promise<{ data: T[]; lastVisible?: QueryDocumentSnapshot<DocumentData> }>} Promesa que resuelve con los datos de la página y el último documento.
   */
  listWithPagination<T extends DocumentData>(collectionName: string, pageSize: number, wheres: Array<[string, WhereFilterOp, any]> = [], orders: Array<[string, OrderByDirection]> = [], startAfterDocument?: DocumentSnapshot<DocumentData>): Promise<{ data: T[]; lastVisible?: QueryDocumentSnapshot<DocumentData> }> {
    return new Promise((resolve, reject) => {
      const collectionRef = collection(this.firestore, collectionName);
      const baseConstraints: QueryConstraint[] = [
        ...wheres.map(([field, operator, value]) => where(field, operator, value)),
        ...orders.map(([field, direction]) => orderBy(field, direction)),
      ];

      const constraints: QueryConstraint[] = startAfterDocument
        ? [...baseConstraints, startAfter(startAfterDocument), limit(pageSize + 1)]
        : [...baseConstraints, limit(pageSize + 1)];

      const q = query(collectionRef, ...constraints);

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
          const items: T[] = [];
          querySnapshot.forEach((doc) => {
            items.push({
              id: doc.id,
              ...doc.data() as T,
            });
          });

          const hasMore = items.length > pageSize;
          if (hasMore) items.pop();

          const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];
          resolve({ data: items, lastVisible });
          unsubscribe();
        },
        (error) => reject(error)
      );
    });
  }

  /**
   * Guarda o actualiza un documento en una colección específica de Firestore.
   * El documento debe incluir un identificador (`id`).
   *
   * @template T Tipo de los datos que se van a guardar, que debe incluir un campo `id`.
   * @param {string} collectionName Nombre de la colección donde se guardará el documento.
   * @param {T} data Datos del documento a guardar.
   * @returns {Promise<void>} Promesa que se resuelve cuando el documento se guarda correctamente.
   */
  setDocument<T extends WithId>(collectionName: string, data: T): Promise<void> {
    const collectionRef = collection(this.firestore, collectionName);
    const docRef = doc(collectionRef, data.id);
    return setDoc(docRef, data);
  }

  /**
   * Obtiene un documento específico de una colección de Firestore por su ID.
   *
   * @param {string} collectionName Nombre de la colección que contiene el documento.
   * @param {string} id ID del documento a obtener.
   * @returns {Promise<DocumentSnapshot<DocumentData>>} Promesa que resuelve con el documento solicitado.
   */
  getDocument(collectionName: string, id: string): Promise<DocumentSnapshot<DocumentData>> {
    const document = doc(this.firestore, collectionName, id);
    return getDoc(document);
  }

  /**
   * Añade un nuevo documento a una colección de Firestore.
   *
   * @template T Tipo de los datos que se van a añadir.
   * @param {string} collectionName Nombre de la colección donde se añadirá el documento.
   * @param {T} data Datos del nuevo documento.
   * @returns {Promise<DocumentReference<T>>} Promesa que resuelve con la referencia del documento añadido.
   */
  addDocument<T extends WithFieldValue<DocumentData>>(collectionName: string, data: T) {
    const collectionRef = collection(this.firestore, collectionName);
    return addDoc(collectionRef, data);
  }

}
