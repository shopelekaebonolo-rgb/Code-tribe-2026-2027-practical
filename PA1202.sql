create database CustomerRecordsDatabase;
 use  CustomerRecordsDatabase;
 
 create table Customer(
     CustomerID INT,
    FirstName VARCHAR(150),
    LastName VARCHAR(150),
    Email VARCHAR(100),
    Gender VARCHAR(150)
 );
 
 desc Customer