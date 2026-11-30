-- 7. Average score
-- Create a stored procedure ComputeAverageScoreForUser that computes and store the average score for a student
-- An average score can be a decimal
DELIMITER //
CREATE PROCEDURE ComputeAverageScoreForUser(IN user_id INT)
BEGIN
    DECLARE average_result FLOAT;
    SELECT AVG(score) INTO average_result
    FROM corrections
    WHERE corrections.user_id = user_id;
    UPDATE users
    SET average_score = average_result
    WHERE id = user_id;
END //
DELIMITER ;
