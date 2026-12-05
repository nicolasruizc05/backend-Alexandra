create database restaurante charset utf8mb4;
use restaurante;
create table Usuarios(
Id int primary key auto_increment,
nombre varchar(100) not null,
correo varchar(150) unique not null,
password varchar(255) not null
);
create table Comidas(
Id int primary key auto_increment,
nombre varchar(100) not null,
descripcion text not null,
precio decimal(10,2) not null,
categoria enum('almuerzo','bebida','postre') not null,
imagen varchar(255),
disponible boolean not null default true,
id_usuario int not null,
foreign key (id_usuario) references Usuarios(Id)
);
SHOW TABLES;
DESCRIBE usuarios;
DESCRIBE comidas;