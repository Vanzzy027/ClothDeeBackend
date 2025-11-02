CREATE TABLE Users (
    id INT PRIMARY KEY IDENTITY,
    username NVARCHAR(50) NOT NULL,
    password NVARCHAR(100) NOT NULL
);
INSERT INTO Users (username, password) VALUES

('Dee', 'password123'), 


('Ann', 'hpassword123'), 


('admin', 'admin');

CREATE TABLE Addresses (
    id INT PRIMARY KEY IDENTITY,
    user_id INT FOREIGN KEY REFERENCES Users(id),
    address NVARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT GETDATE()
);

CREATE TABLE Orders (
    id INT PRIMARY KEY IDENTITY,
    user_id INT FOREIGN KEY REFERENCES Users(id),
    cart NVARCHAR(MAX) NOT NULL,
    total INT NOT NULL,
    created_at DATETIME DEFAULT GETDATE()
);
