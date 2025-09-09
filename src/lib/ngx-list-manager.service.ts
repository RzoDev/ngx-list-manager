import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NgxListManager<T> {

  /**
   * A variable that contains the elements of the list.
   */
  private _list: T[] = [];

  /**
   * Returns a boolean value indicating if the item passed exists on the list.
   * @param item A item value.
   * @returns A boolean value..
   */
  private exists(item: T): boolean{
    return this._list.some((e)=>JSON.stringify(e)===JSON.stringify(item));
  }

  /**
   * Insert or remove using the boolean param insert as flag, the passed element will be inserted if insert parameter is true and it does not alredy exist, or deleted if it is false and exists on the list.
   * @param item A item value to insert or remove from the list.
   * @param insert A boolean value.
   */
  insertOrRemove(item: T, insert: boolean){
    const exists = this.exists(item);
    if(insert && !exists){
      this.insert(item);
    }else if(!insert && exists){
      this.remove(item);
    }
  }

  /**
   * Insert a new element into the list if it doesn't already exist. If force parameter is true, the element will be inserted.
   * @param item A item value to insert.
   * @param force A boolean value. (default = false)
   */
  insert(item: T, force: boolean = false){
    const exists = this.exists(item);
    if(!exists || force){
      this._list.push(item);
    }
  }

  /**
   * Delete an item that match with the passed element.
   * @param item 
   */
  remove(item: T){
    const exists = this.exists(item);
    if(exists){
      this._list = this._list.filter((e)=>JSON.stringify(e)!==JSON.stringify(item));
    }
  }

  /**
   * Delete an item at passed position.
   * @param item 
   */
  removeIndex(index: number){
    const exists =this._list[index];
    if(exists){
      this._list = this._list.filter((e,i)=>i!==index);
    }
  }

  /**
   * Assign a complete list.
   * @param list 
   */
  assign(list: T[]){
    this._list = list; 
  }

  /**
   * Clear the list.
   */
  clear(){
    this._list = [];
  }

  /**
   * Return the complete list.
   * @returns List that contains all elements added.
   */
  list(): T[]{
    return this._list;
  }
}
