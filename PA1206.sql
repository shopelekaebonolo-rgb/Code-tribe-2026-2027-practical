create database CustomerRecordsDatabase;
 use  CustomerRecordsDatabase;
 
 create table Customer(
     CustomerID INT,
    FirstName VARCHAR(150),
    LastName VARCHAR(150),
    Email VARCHAR(100),
    Gender VARCHAR(150)
 );
 
 Insert into Customer (CustomerID,FirstName,LastName,Email,Gender)
values
(1, 'Thabo', 'Mokoena', 'thabo.mokoena@example.com', 'Male'),
(2, 'Naledi', 'Pule', 'naledi.pule@example.com', 'Female'),
(3, 'Michael', 'Smith', 'michael.smith@example.com', 'Male'),
(4, 'Aisha', 'Khan', 'aisha.khan@example.com','Female');

Alter Table Customer
Add Primary key (CustomerID);
update Customer
set LastName = 'Stevensen'
where CustomerID = 3;