import { Db } from 'mongodb';

declare global {
  interface Window {
    db: Db;
  }
}

export {};
