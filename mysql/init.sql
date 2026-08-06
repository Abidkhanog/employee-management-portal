-- mysql/init.sql
-- Creates the employee_db database and employees table.
-- Run this once against your local MySQL server before starting the backend.

CREATE DATABASE IF NOT EXISTS employee_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  salary DECIMAL(12, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample seed data so the UI has something to display immediately
INSERT INTO employees (name, email, department, salary) VALUES
  ('Aisha Khan', 'aisha.khan@example.com', 'Engineering', 85000.00),
  ('Rahul Mehta', 'rahul.mehta@example.com', 'Marketing', 62000.00),
  ('Sara Ali', 'sara.ali@example.com', 'Human Resources', 58000.00)
ON DUPLICATE KEY UPDATE name = VALUES(name);
