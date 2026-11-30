-- 6. Add bonus
-- Create a stored procedure AddBonus that adds a new correction for a student
DELIMITER //
CREATE PROCEDURE AddBonus(IN user_id INT, IN project_name VARCHAR(255), IN score INT)
BEGIN
    DECLARE found_id INT;
    SELECT id INTO found_id FROM projects WHERE name = project_name LIMIT 1;
    IF found_id IS NULL THEN
        INSERT INTO projects (name) VALUES (project_name);
        SET found_id = LAST_INSERT_ID();
    END IF;
    INSERT INTO corrections (user_id, project_id, score) VALUES (user_id, found_id, score);
END //
DELIMITER ;
