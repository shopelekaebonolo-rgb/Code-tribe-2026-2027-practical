create database CustomerRecordsDatabase;
 use  CustomerRecordsDatabase;
 
 create table Customer(
     CustomerID INT,
    FirstName VARCHAR(150),
    LastName VARCHAR(150),
    Email VARCHAR(100),
    Gender VARCHAR(150)
 );
 
 Alter Table Customer 
Add Age INT;

 Insert into Customer (CustomerID,FirstName,LastName,Age,Email,Gender)
values
(5, 'Thabo', 'Mokoena', 23,'thabo.mokoena@example.com', 'Male'),
(12, 'Naledi', 'Pule',32, 'naledi.pule@example.com', 'Female'),
(55, 'Michael', 'Smith',27, 'michael.smith@example.com' ,'Male'),
(101, 'Aisha', 'Khan',25, 'aisha.khan@example.com','Female');

select * from Customer
where Gender = "female"
 and Age > 25;