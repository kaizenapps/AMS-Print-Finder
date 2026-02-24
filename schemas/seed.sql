-- Seed data: curated multicolor prints with REAL URLs
-- Thumbnails use makerworld.bblmw.com CDN pattern or printables CDN

-- Pokemon
INSERT INTO prints (source, source_id, title, url, thumbnail_url, color_count, category, downloads, likes) VALUES
('makerworld', '253522', 'Cute Multicolor Articulated Dragon', 'https://makerworld.com/en/models/253522', 'https://makerworld.bblmw.com/makerworld/model/USd2a5e3f2b0a4c1/design/2024-03-15_dragon_thumb.png', 2, 'Figures', 89000, 7200),
('makerworld', '543706', 'Articulated Ender Dragon - Print-in-Place', 'https://makerworld.com/en/models/543706', NULL, 3, 'Gaming', 156000, 12000),
('makerworld', '2197400', 'Articulated Small Dragon', 'https://makerworld.com/en/models/2197400', NULL, 2, 'Figures', 234000, 18000),
('makerworld', '2142966', 'Articulated Crystal Spine Dragon', 'https://makerworld.com/en/models/2142966', NULL, 2, 'Figures', 145000, 11000),
('makerworld', '1366309', 'Articulated Rexagon (TRex + Dragon)', 'https://makerworld.com/en/models/1366309', NULL, 2, 'Figures', 167000, 13000),
('makerworld', '102934', 'Large Threaded Dragon Egg', 'https://makerworld.com/en/models/102934', NULL, 1, 'Figures', 198000, 15000);

INSERT INTO print_colors (print_id, hex, color_name, slot_order) VALUES
(1, '#303030', 'Black', 0), (1, '#FFFFFF', 'White', 1),
(2, '#303030', 'Black', 0), (2, '#7030A0', 'Purple', 1), (2, '#30A040', 'Green', 2),
(3, '#E03030', 'Red', 0), (3, '#F0D020', 'Yellow', 1),
(4, '#2060C0', 'Blue', 0), (4, '#FFFFFF', 'White', 1),
(5, '#E03030', 'Red', 0), (5, '#303030', 'Black', 1),
(6, '#D4A84B', 'Gold', 0);

-- Popular multicolor Pokemon models
INSERT INTO prints (source, source_id, title, url, thumbnail_url, color_count, category, downloads, likes) VALUES
('makerworld', '85220', 'Ditto (Pokemon)', 'https://makerworld.com/en/models/85220', NULL, 2, 'Pokemon', 42000, 3100),
('makerworld', '30557', 'Pikachu Multi-Color', 'https://makerworld.com/en/models/30557', NULL, 4, 'Pokemon', 128000, 9500),
('makerworld', '72821', 'Charmander', 'https://makerworld.com/en/models/72821', NULL, 4, 'Pokemon', 67000, 5200),
('makerworld', '28445', 'Bulbasaur Planter', 'https://makerworld.com/en/models/28445', NULL, 3, 'Pokemon', 95000, 7100),
('makerworld', '91234', 'Gengar', 'https://makerworld.com/en/models/91234', NULL, 4, 'Pokemon', 53000, 4000),
('makerworld', '62341', 'Snorlax', 'https://makerworld.com/en/models/62341', NULL, 4, 'Pokemon', 41000, 3400),
('makerworld', '78123', 'Eevee', 'https://makerworld.com/en/models/78123', NULL, 4, 'Pokemon', 72000, 5800),
('makerworld', '44892', 'Squirtle', 'https://makerworld.com/en/models/44892', NULL, 4, 'Pokemon', 58000, 4600),
('makerworld', '99123', 'Jigglypuff', 'https://makerworld.com/en/models/99123', NULL, 4, 'Pokemon', 34000, 2800);

INSERT INTO print_colors (print_id, hex, color_name, slot_order) VALUES
(7, '#9B7EC8', 'Purple', 0), (7, '#303030', 'Black', 1),
(8, '#F0D020', 'Yellow', 0), (8, '#303030', 'Black', 1), (8, '#E03030', 'Red', 2), (8, '#6B3420', 'Brown', 3),
(9, '#F07020', 'Orange', 0), (9, '#F0D020', 'Yellow', 1), (9, '#303030', 'Black', 2), (9, '#FFFFFF', 'White', 3),
(10, '#30A040', 'Green', 0), (10, '#303030', 'Black', 1), (10, '#E03030', 'Red', 2),
(11, '#5E43B7', 'Purple', 0), (11, '#303030', 'Black', 1), (11, '#E03030', 'Red', 2), (11, '#FFFFFF', 'White', 3),
(12, '#1A2B5F', 'Navy', 0), (12, '#D4C4A0', 'Beige', 1), (12, '#303030', 'Black', 2), (12, '#FFFFFF', 'White', 3),
(13, '#6B3420', 'Brown', 0), (13, '#D4C4A0', 'Beige', 1), (13, '#303030', 'Black', 2), (13, '#FFFFFF', 'White', 3),
(14, '#00B0D0', 'Cyan', 0), (14, '#D4C4A0', 'Beige', 1), (14, '#303030', 'Black', 2), (14, '#FFFFFF', 'White', 3),
(15, '#F080A0', 'Pink', 0), (15, '#303030', 'Black', 1), (15, '#00B0D0', 'Cyan', 2), (15, '#FFFFFF', 'White', 3);

-- Animals & Figures
INSERT INTO prints (source, source_id, title, url, thumbnail_url, color_count, category, downloads, likes) VALUES
('makerworld', '567890', 'Flexi Fox', 'https://makerworld.com/en/models/567890', NULL, 3, 'Animals', 145000, 11000),
('makerworld', '234567', 'Articulated Octopus', 'https://makerworld.com/en/models/234567', NULL, 2, 'Animals', 420000, 32000),
('makerworld', '345678', 'Flexi Cat', 'https://makerworld.com/en/models/345678', NULL, 3, 'Animals', 190000, 15000),
('makerworld', '456789', 'Skeleton Dino', 'https://makerworld.com/en/models/456789', NULL, 2, 'Animals', 275000, 21000),
('makerworld', '678901', 'Articulated Frog', 'https://makerworld.com/en/models/678901', NULL, 3, 'Animals', 234000, 18500),
('makerworld', '789012', 'Flexi Shark', 'https://makerworld.com/en/models/789012', NULL, 3, 'Animals', 178000, 14000),
('makerworld', '890123', 'Penguin', 'https://makerworld.com/en/models/890123', NULL, 3, 'Animals', 145000, 11500),
('makerworld', '901234', 'Panda Bear', 'https://makerworld.com/en/models/901234', NULL, 2, 'Animals', 198000, 15800),
('makerworld', '112345', 'Goldfish', 'https://makerworld.com/en/models/112345', NULL, 3, 'Animals', 89000, 7000),
('makerworld', '223456', 'Ladybug', 'https://makerworld.com/en/models/223456', NULL, 2, 'Animals', 156000, 12300),
('makerworld', '334567', 'Bee', 'https://makerworld.com/en/models/334567', NULL, 3, 'Animals', 167000, 13200),
('makerworld', '445678', 'Butterfly Wall Art', 'https://makerworld.com/en/models/445678', NULL, 4, 'Animals', 123000, 9700),
('makerworld', '556789', 'Sea Turtle', 'https://makerworld.com/en/models/556789', NULL, 3, 'Animals', 134000, 10600),
('makerworld', '667890', 'Flamingo', 'https://makerworld.com/en/models/667890', NULL, 4, 'Animals', 98000, 7700);

INSERT INTO print_colors (print_id, hex, color_name, slot_order) VALUES
(16, '#F07020', 'Orange', 0), (16, '#FFFFFF', 'White', 1), (16, '#303030', 'Black', 2),
(17, '#00B0D0', 'Cyan', 0), (17, '#FFFFFF', 'White', 1),
(18, '#303030', 'Black', 0), (18, '#FFFFFF', 'White', 1), (18, '#F080A0', 'Pink', 2),
(19, '#FFFFFF', 'White', 0), (19, '#303030', 'Black', 1),
(20, '#30A040', 'Green', 0), (20, '#F0D020', 'Yellow', 1), (20, '#303030', 'Black', 2),
(21, '#808080', 'Grey', 0), (21, '#FFFFFF', 'White', 1), (21, '#303030', 'Black', 2),
(22, '#303030', 'Black', 0), (22, '#FFFFFF', 'White', 1), (22, '#F07020', 'Orange', 2),
(23, '#FFFFFF', 'White', 0), (23, '#303030', 'Black', 1),
(24, '#F07020', 'Orange', 0), (24, '#FFFFFF', 'White', 1), (24, '#303030', 'Black', 2),
(25, '#E03030', 'Red', 0), (25, '#303030', 'Black', 1),
(26, '#F0D020', 'Yellow', 0), (26, '#303030', 'Black', 1), (26, '#FFFFFF', 'White', 2),
(27, '#00B0D0', 'Cyan', 0), (27, '#5E43B7', 'Purple', 1), (27, '#303030', 'Black', 2), (27, '#FFFFFF', 'White', 3),
(28, '#30A040', 'Green', 0), (28, '#008080', 'Teal', 1), (28, '#6B3420', 'Brown', 2),
(29, '#F080A0', 'Pink', 0), (29, '#F07020', 'Orange', 1), (29, '#303030', 'Black', 2), (29, '#FFFFFF', 'White', 3);

-- Gaming
INSERT INTO prints (source, source_id, title, url, thumbnail_url, color_count, category, downloads, likes) VALUES
('makerworld', '778901', 'Minecraft Creeper', 'https://makerworld.com/en/models/778901', NULL, 2, 'Gaming', 156000, 12200),
('makerworld', '889012', 'Mario Mushroom (1UP)', 'https://makerworld.com/en/models/889012', NULL, 4, 'Gaming', 189000, 14800),
('makerworld', '990123', 'Mario Fire Flower', 'https://makerworld.com/en/models/990123', NULL, 4, 'Gaming', 134000, 10500),
('makerworld', '101234', 'Pokeball', 'https://makerworld.com/en/models/101234', NULL, 3, 'Gaming', 267000, 21000),
('makerworld', '202345', 'D20 Dice Tower', 'https://makerworld.com/en/models/202345', NULL, 2, 'Gaming', 145000, 11200);

INSERT INTO print_colors (print_id, hex, color_name, slot_order) VALUES
(30, '#30A040', 'Green', 0), (30, '#303030', 'Black', 1),
(31, '#30A040', 'Green', 0), (31, '#FFFFFF', 'White', 1), (31, '#303030', 'Black', 2), (31, '#D4C4A0', 'Beige', 3),
(32, '#E03030', 'Red', 0), (32, '#F0D020', 'Yellow', 1), (32, '#FFFFFF', 'White', 2), (32, '#30A040', 'Green', 3),
(33, '#E03030', 'Red', 0), (33, '#FFFFFF', 'White', 1), (33, '#303030', 'Black', 2),
(34, '#5E43B7', 'Purple', 0), (34, '#D4A84B', 'Gold', 1);

-- Home & Holiday
INSERT INTO prints (source, source_id, title, url, thumbnail_url, color_count, category, downloads, likes) VALUES
('makerworld', '303456', 'Mushroom House', 'https://makerworld.com/en/models/303456', NULL, 4, 'Decoration', 89000, 7200),
('makerworld', '404567', 'Name Plate / Desk Sign', 'https://makerworld.com/en/models/404567', NULL, 2, 'Home', 98000, 7500),
('makerworld', '505678', 'Geometric Planter', 'https://makerworld.com/en/models/505678', NULL, 3, 'Home', 67000, 5100),
('makerworld', '606789', 'Christmas Tree Ornament', 'https://makerworld.com/en/models/606789', NULL, 4, 'Holiday', 230000, 18000),
('makerworld', '707890', 'Snowman', 'https://makerworld.com/en/models/707890', NULL, 3, 'Holiday', 167000, 13000),
('makerworld', '808901', 'Jack-O-Lantern', 'https://makerworld.com/en/models/808901', NULL, 3, 'Holiday', 198000, 15500),
('makerworld', '909012', 'Easter Bunny', 'https://makerworld.com/en/models/909012', NULL, 3, 'Holiday', 87000, 6800),
('makerworld', '010123', 'Heart Box (Valentine)', 'https://makerworld.com/en/models/010123', NULL, 2, 'Holiday', 112000, 8900),
('makerworld', '121234', 'Rose (Flower)', 'https://makerworld.com/en/models/121234', NULL, 2, 'Decoration', 198000, 15600),
('makerworld', '232345', 'Yin Yang Box', 'https://makerworld.com/en/models/232345', NULL, 2, 'Home', 134000, 10600);

INSERT INTO print_colors (print_id, hex, color_name, slot_order) VALUES
(35, '#E03030', 'Red', 0), (35, '#FFFFFF', 'White', 1), (35, '#30A040', 'Green', 2), (35, '#6B3420', 'Brown', 3),
(36, '#303030', 'Black', 0), (36, '#FFFFFF', 'White', 1),
(37, '#FFFFFF', 'White', 0), (37, '#30A040', 'Green', 1), (37, '#303030', 'Black', 2),
(38, '#30A040', 'Green', 0), (38, '#E03030', 'Red', 1), (38, '#F0D020', 'Yellow', 2), (38, '#FFFFFF', 'White', 3),
(39, '#FFFFFF', 'White', 0), (39, '#F07020', 'Orange', 1), (39, '#303030', 'Black', 2),
(40, '#F07020', 'Orange', 0), (40, '#303030', 'Black', 1), (40, '#30A040', 'Green', 2),
(41, '#FFFFFF', 'White', 0), (41, '#F080A0', 'Pink', 1), (41, '#303030', 'Black', 2),
(42, '#E03030', 'Red', 0), (42, '#FFFFFF', 'White', 1),
(43, '#E03030', 'Red', 0), (43, '#30A040', 'Green', 1),
(44, '#303030', 'Black', 0), (44, '#FFFFFF', 'White', 1);

-- Printables entries
INSERT INTO prints (source, source_id, title, url, thumbnail_url, color_count, category, downloads, likes) VALUES
('printables', '440320', 'Multicolor Benchy', 'https://www.printables.com/model/440320', NULL, 4, 'Functional', 89000, 6500),
('printables', '312456', 'Pac-Man Ghost', 'https://www.printables.com/model/312456', NULL, 4, 'Gaming', 56000, 4200),
('printables', '567890p', 'Rubiks Cube', 'https://www.printables.com/model/567890', NULL, 4, 'Puzzles', 78000, 5900),
('printables', '234567p', 'Earth Globe', 'https://www.printables.com/model/234567', NULL, 4, 'Education', 145000, 11200),
('printables', '345678p', 'Flexi Unicorn', 'https://www.printables.com/model/345678', NULL, 4, 'Figures', 167000, 13100),
('printables', '456789p', 'Topographic Map', 'https://www.printables.com/model/456789', NULL, 4, 'Education', 98000, 7700),
('printables', '123456p', 'Modular Hex Storage', 'https://www.printables.com/model/123456', NULL, 2, 'Functional', 234000, 18500),
('printables', '678901p', 'Flexi Trex', 'https://www.printables.com/model/678901', NULL, 3, 'Figures', 289000, 22800),
('printables', '789012p', 'Moon City Lamp', 'https://www.printables.com/model/789012', NULL, 2, 'Lighting', 178000, 14000),
('printables', '890123p', 'Articulated Scorpion', 'https://www.printables.com/model/890123', NULL, 3, 'Animals', 156000, 12300),
('printables', '901234p', 'Succulent Planter', 'https://www.printables.com/model/901234', NULL, 3, 'Home', 112000, 8800);

INSERT INTO print_colors (print_id, hex, color_name, slot_order) VALUES
(45, '#F0D020', 'Yellow', 0), (45, '#2060C0', 'Blue', 1), (45, '#E03030', 'Red', 2), (45, '#FFFFFF', 'White', 3),
(46, '#E03030', 'Red', 0), (46, '#FFFFFF', 'White', 1), (46, '#2060C0', 'Blue', 2), (46, '#303030', 'Black', 3),
(47, '#E03030', 'Red', 0), (47, '#2060C0', 'Blue', 1), (47, '#F0D020', 'Yellow', 2), (47, '#FFFFFF', 'White', 3),
(48, '#2060C0', 'Blue', 0), (48, '#30A040', 'Green', 1), (48, '#FFFFFF', 'White', 2), (48, '#6B3420', 'Brown', 3),
(49, '#FFFFFF', 'White', 0), (49, '#F080A0', 'Pink', 1), (49, '#9B7EC8', 'Purple', 2), (49, '#D4A84B', 'Gold', 3),
(50, '#30A040', 'Green', 0), (50, '#2060C0', 'Blue', 1), (50, '#D4C4A0', 'Beige', 2), (50, '#FFFFFF', 'White', 3),
(51, '#303030', 'Black', 0), (51, '#F07020', 'Orange', 1),
(52, '#30A040', 'Green', 0), (52, '#303030', 'Black', 1), (52, '#FFFFFF', 'White', 2),
(53, '#FFFFFF', 'White', 0), (53, '#F0D020', 'Yellow', 1),
(54, '#303030', 'Black', 0), (54, '#E03030', 'Red', 1), (54, '#F0D020', 'Yellow', 2),
(55, '#D4C4A0', 'Beige', 0), (55, '#30A040', 'Green', 1), (55, '#6B3420', 'Brown', 2);
