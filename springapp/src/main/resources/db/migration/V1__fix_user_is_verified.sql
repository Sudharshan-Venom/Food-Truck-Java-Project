-- Fix the is_verified column in the user table
-- This script adds a default value to the is_verified column

ALTER TABLE user 
MODIFY COLUMN is_verified BOOLEAN NOT NULL DEFAULT FALSE;

-- Ensure the column exists with the correct name and default value
-- If the column doesn't exist, add it
-- If it exists but has wrong name, rename it
-- Note: This is MySQL specific syntax

-- For MySQL 8.0+
-- ALTER TABLE user 
-- CHANGE COLUMN isVerified is_verified BOOLEAN NOT NULL DEFAULT FALSE;

-- Alternative if column doesn't exist:
-- ALTER TABLE user 
-- ADD COLUMN is_verified BOOLEAN NOT NULL DEFAULT FALSE;
