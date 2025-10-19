 import { DatabaseSync } from 'node:sqlite'
 const db = new DatabaseSync(':memory:')
 
 db.exec('PRAGMA foreign_keys = ON;')

 //Execute SQL statements from strings
 db.exec(`
      CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
      )
    `)

 db.exec(`
    CREATE TABLE todos (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         user_id INTEGER,
         firstName TEXT,
         lastName  TEXT,
         phoneNo   TEXT,
         emailId   TEXT,
         dob       TEXT,
         verificationId TEXT,
         fileNo    TEXT,
         checkBox TEXT,
         completed BOOLEAN DEFAULT 0,
         FOREIGN KEY(user_id) REFERENCES users(id)
        ) 
    `)

export default db