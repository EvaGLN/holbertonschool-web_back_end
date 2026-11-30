-- 2. Best band ever!
-- Ranks origins of bands, ordered by number of fans + to -
SELECT origin, SUM(fans) AS nb_fans
FROM metal_bands
GROUP BY origin
ORDER BY nb_fans DESC;
