DELETE FROM "user";
DELETE FROM "group";
DELETE FROM "post";

INSERT INTO "user" VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '{"username":"molly@books.com","password":"$1$xHhSqRIa$vZ2PU88mLrDNAkCcCewGD1"}');
INSERT INTO "user" VALUES ('e0f66a03-af36-472a-8768-cdc857829102', '{"username":"anna@books.com","password":"$1$VmyYXDiM$cqp06JwqgIFOnsZUhiXg90"}');
INSERT INTO "user" VALUES ('5ffc1390-60f3-4313-8f0a-c752b85f4b33', '{"username":"mysterio@books.com","password":"$1$xdD4pttZ$kQdnomd88hnGhVv9lNuQO1"}');

INSERT INTO "group" VALUES ('23bfb6d0-41fb-4c62-9405-8aca5f0d8c64', 'f3b4d6f6-13c1-472c-a117-f859236896ae', '{"name":"Molly Group 1","members": ["f3b4d6f6-13c1-472c-a117-f859236896ae"]}');
INSERT INTO "group" VALUES ('34604ed8-94fa-491d-9774-2a26704d0b72', 'f3b4d6f6-13c1-472c-a117-f859236896ae', '{"name":"Molly Group 2","members": ["f3b4d6f6-13c1-472c-a117-f859236896ae"]}');
INSERT INTO "group" VALUES ('f4a1acdc-1e32-42af-bbb0-33e9a1f907cf', 'f3b4d6f6-13c1-472c-a117-f859236896ae', '{"name":"Molly Group 3","members": ["f3b4d6f6-13c1-472c-a117-f859236896ae"]}');

INSERT INTO "group" VALUES ('ce744c3c-99b7-421b-a6cc-e1aa086f48a7', 'e0f66a03-af36-472a-8768-cdc857829102', '{"name":"Anna Group 1","members": ["e0f66a03-af36-472a-8768-cdc857829102"]}');
INSERT INTO "group" VALUES ('ac0a6d7f-9f31-49fa-9f7d-1cd44314d837', 'e0f66a03-af36-472a-8768-cdc857829102', '{"name":"Anna Group 2","members": ["e0f66a03-af36-472a-8768-cdc857829102"]}');
INSERT INTO "group" VALUES ('557bceef-338c-40ea-b521-a8c0b115fb24', 'e0f66a03-af36-472a-8768-cdc857829102', '{"name":"Anna Group 3","members": ["e0f66a03-af36-472a-8768-cdc857829102"]}');

INSERT INTO "group" VALUES ('0fb16197-8feb-4ac2-8143-115998d09f05', '5ffc1390-60f3-4313-8f0a-c752b85f4b33', '{"name":"Mysterious Group","members":["5ffc1390-60f3-4313-8f0a-c752b85f4b33"]}');

INSERT INTO "post"("user", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '{"time":"2024-02-13T20:08:37Z", "content":"Molly Public Post."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '23bfb6d0-41fb-4c62-9405-8aca5f0d8c64', '{"time":"2026-07-02T06:04:47Z", "content":"Molly Group 1 Post 1."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '23bfb6d0-41fb-4c62-9405-8aca5f0d8c64', '{"time":"2026-07-05T09:15:00Z", "content":"Molly Group 1 Post 2."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '23bfb6d0-41fb-4c62-9405-8aca5f0d8c64', '{"time":"2026-07-08T14:30:00Z", "content":"Molly Group 1 Post 3."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '23bfb6d0-41fb-4c62-9405-8aca5f0d8c64', '{"time":"2026-07-11T18:45:00Z", "content":"Molly Group 1 Post 4."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '34604ed8-94fa-491d-9774-2a26704d0b72', '{"time":"2026-09-11T12:19:17Z", "content":"Molly Group 2 Post 1."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '34604ed8-94fa-491d-9774-2a26704d0b72', '{"time":"2026-09-14T08:20:00Z", "content":"Molly Group 2 Post 2."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '34604ed8-94fa-491d-9774-2a26704d0b72', '{"time":"2026-09-17T12:35:00Z", "content":"Molly Group 2 Post 3."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', '34604ed8-94fa-491d-9774-2a26704d0b72', '{"time":"2026-09-20T16:50:00Z", "content":"Molly Group 2 Post 4."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', 'f4a1acdc-1e32-42af-bbb0-33e9a1f907cf', '{"time":"2026-05-09T14:45:10Z", "content":"Molly Group 3 Post 1."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', 'f4a1acdc-1e32-42af-bbb0-33e9a1f907cf', '{"time":"2026-05-12T07:10:00Z", "content":"Molly Group 3 Post 2."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', 'f4a1acdc-1e32-42af-bbb0-33e9a1f907cf', '{"time":"2026-05-15T11:25:00Z", "content":"Molly Group 3 Post 3."}');
INSERT INTO "post"("user", "group", data) VALUES ('f3b4d6f6-13c1-472c-a117-f859236896ae', 'f4a1acdc-1e32-42af-bbb0-33e9a1f907cf', '{"time":"2026-05-18T15:40:00Z", "content":"Molly Group 3 Post 4."}');

INSERT INTO "post"("user", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', '{"time":"2024-04-18T00:46:06Z", "content":"Anna Public Post."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ce744c3c-99b7-421b-a6cc-e1aa086f48a7', '{"time":"2026-09-11T21:26:33Z", "content":"Anna Group 1 Post 1."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ce744c3c-99b7-421b-a6cc-e1aa086f48a7', '{"time":"2026-09-14T09:05:00Z", "content":"Anna Group 1 Post 2."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ce744c3c-99b7-421b-a6cc-e1aa086f48a7', '{"time":"2026-09-17T13:20:00Z", "content":"Anna Group 1 Post 3."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ce744c3c-99b7-421b-a6cc-e1aa086f48a7', '{"time":"2026-09-20T17:35:00Z", "content":"Anna Group 1 Post 4."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ac0a6d7f-9f31-49fa-9f7d-1cd44314d837', '{"time":"2024-02-16T07:39:02Z", "content":"Anna Group 2 Post 1."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ac0a6d7f-9f31-49fa-9f7d-1cd44314d837', '{"time":"2024-02-19T10:15:00Z", "content":"Anna Group 2 Post 2."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ac0a6d7f-9f31-49fa-9f7d-1cd44314d837', '{"time":"2024-02-22T14:30:00Z", "content":"Anna Group 2 Post 3."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', 'ac0a6d7f-9f31-49fa-9f7d-1cd44314d837', '{"time":"2024-02-25T18:45:00Z", "content":"Anna Group 2 Post 4."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', '557bceef-338c-40ea-b521-a8c0b115fb24', '{"time":"2026-10-21T07:11:33Z", "content":"Anna Group 3 Post 1."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', '557bceef-338c-40ea-b521-a8c0b115fb24', '{"time":"2026-10-24T08:40:00Z", "content":"Anna Group 3 Post 2."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', '557bceef-338c-40ea-b521-a8c0b115fb24', '{"time":"2026-10-27T12:55:00Z", "content":"Anna Group 3 Post 3."}');
INSERT INTO "post"("user", "group", data) VALUES ('e0f66a03-af36-472a-8768-cdc857829102', '557bceef-338c-40ea-b521-a8c0b115fb24', '{"time":"2026-10-30T17:10:00Z", "content":"Anna Group 3 Post 4."}');

INSERT INTO "post"("user", "group",data) VALUES ('5ffc1390-60f3-4313-8f0a-c752b85f4b33', '0fb16197-8feb-4ac2-8143-115998d09f05', '{"time":"2026-12-03T07:11:33Z", "content":"Mysterious Post."}');