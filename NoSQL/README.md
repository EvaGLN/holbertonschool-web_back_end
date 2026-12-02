<div align="center"><img src="https://github.com/ksyv/holbertonschool-web_front_end/blob/main/baniere_holberton.png"></div>

# NoSQL

## Table of Contents :

  - [0. List all databases](#subparagraph0)
  - [1. Create a database](#subparagraph1)
  - [2. Insert document](#subparagraph2)
  - [3. All documents](#subparagraph3)
  - [4. All matches](#subparagraph4)
  - [5. Count](#subparagraph5)
  - [6. Update](#subparagraph6)
  - [7. Delete by match](#subparagraph7)
  - [8. List all documents in Python](#subparagraph8)
  - [9. Insert a document in Python](#subparagraph9)
  - [10. Change school topics](#subparagraph10)
  - [11. Where can I learn Python?](#subparagraph11)
  - [12. Log stats](#subparagraph12)
  - [13. Regex filter](#subparagraph13)
  - [14. Top students](#subparagraph14)
  - [15. Log stats - new version](#subparagraph15)
## Resources

**Read or watch**:

- [NoSQL Databases Explained](/rltoken/0HR2bZ3XFJzkttuEVF5Rug) 
- [What is NoSQL ?](/rltoken/JGxz6PJsAN9cjBBT_WVCAg) 
- [MongoDB with Python Crash Course - Tutorial for Beginners](/rltoken/PkdXgnfXUfJIk5iqf9Wp4A) 
- [MongoDB Tutorial 2 : Insert, Update, Remove, Query](/rltoken/y6ncfHy0Hn7uqaIyitWQRg) 
- [Aggregation](/rltoken/sIORcQADQT2Wf2opdMu30Q) 
- [Introduction to MongoDB and Python](/rltoken/BLt93wwWTkVQWVlSDerI1g) 
- [mongo Shell Methods](/rltoken/q-RfEFpmN-fGiX-SvmQjHA) 
- [The mongo Shell](/rltoken/fmrWM3wzfC2d2-WHqzzPBQ) 


## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](/rltoken/2Kw4G-iwbeaF3gBMQiUZJg), __without the help of Google__:

### General

- What NoSQL means
- What is difference between SQL and NoSQL
- What is ACID
- What is a document storage
- What are NoSQL types
- What are benefits of a NoSQL database
- How to query information from a NoSQL database
- How to insert/update/delete information from a NoSQL database
- How to use MongoDB


## Requirements

### MongoDB Command File

- All your files will be interpreted/compiled on Ubuntu 20.04 LTS using `MongoDB` (version 4.4)
- All your files should end with a new line
- The first line of all your files should be a comment: `// my comment`
- A `README.md` file, at the root of the folder of the project, is mandatory
- The length of your files will be tested using `wc`

### Python Scripts

- All your files will be interpreted/compiled on Ubuntu 20.04 LTS using `python3` (version 3.9) and `PyMongo` (version 4.8.0)
- All your files should end with a new line
- The first line of all your files should be exactly `#!/usr/bin/env python3`
- A `README.md` file, at the root of the folder of the project, is mandatory
- Your code should use the `pycodestyle` style (version 2.5.\*)
- The length of your files will be tested using `wc`
- All your modules should have a documentation (`python3 -c 'print(__import__("my_module").__doc__)'`)
- All your functions should have a documentation (`python3 -c 'print(__import__("my_module").my_function.__doc__)'`
- Your code should not be executed when imported (by using `if __name__ == "__main__"`:)

---

### Install MongoDB 4.4 in the sandbox (Ubuntu 22.04)

#### 1. Install the missing `libssl1.1` dependency

MongoDB 4.x requires **OpenSSL 1.1**, which isn’t included in Ubuntu 22.04.

```bash
echo "deb http://security.ubuntu.com/ubuntu focal-security main" | sudo tee /etc/apt/sources.list.d/focal-security.list
sudo apt update
sudo apt install -y libssl1.1
sudo rm /etc/apt/sources.list.d/focal-security.list
sudo apt update
```

#### 2. Add the MongoDB 4.4 repository and key

```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-4.4.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/4.4 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-4.4.list
sudo apt update
```

#### 3. Install MongoDB 4.4 packages

```bash
sudo apt install -y mongodb-org
```

#### 4. Prepare required directories and permissions

```bash
sudo mkdir -p /var/lib/mongodb /var/log/mongodb
sudo chown -R mongodb:mongodb /var/lib/mongodb /var/log/mongodb
```

#### 5. Start `mongod`

```bash
sudo -u mongodb /usr/bin/mongod --config /etc/mongod.conf &
```

This runs MongoDB in the foreground.  

### Verification

Check the MongoDB version:

```bash
mongod --version
```

Expected output should show something like `v4.4.xx`.

---


## Task
### 0. List all databases <a name='subparagraph0'></a>

Write a script that lists all databases in MongoDB.

```scss
guillaume@ubuntu:~/$ cat 0-list_databases | mongo
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017
MongoDB server version: 3.6.3
admin        0.000GB
config       0.000GB
local        0.000GB
logs         0.005GB
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `0-list_databases`

---

### 1. Create a database <a name='subparagraph1'></a>

Write a script that creates or uses the database `my_db`:

```scss
guillaume@ubuntu:~/$ cat 0-list_databases | mongo
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017
MongoDB server version: 3.6.3
admin        0.000GB
config       0.000GB
local        0.000GB
logs         0.005GB
bye
guillaume@ubuntu:~/$
guillaume@ubuntu:~/$ cat 1-use_or_create_database | mongo
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017
MongoDB server version: 3.6.3
switched to db my_db
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `1-use_or_create_database`

---

### 2. Insert document <a name='subparagraph2'></a>

Write a script that inserts a document in the collection `school`:

* The document must have one attribute `name` with value "Holberton school"
* The database name will be passed as option of `mongo` command

```scss
guillaume@ubuntu:~/$ cat 2-insert | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
WriteResult({ "nInserted" : 1 })
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `2-insert`

---

### 3. All documents <a name='subparagraph3'></a>

Write a script that lists all documents in the collection `school`:

* The database name will be passed as option of `mongo` command

```scss
guillaume@ubuntu:~/$ cat 3-all | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
{ "_id" : ObjectId("5a8fad532b69437b63252406"), "name" : "Holberton school" }
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `3-all`

---

### 4. All matches <a name='subparagraph4'></a>

Write a script that lists all documents with `name="Holberton school"` in the collection `school`:

* The database name will be passed as option of `mongo` command

```scss
guillaume@ubuntu:~/$ cat 4-match | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
{ "_id" : ObjectId("5a8fad532b69437b63252406"), "name" : "Holberton school" }
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `4-match`

---

### 5. Count <a name='subparagraph5'></a>

Write a script that displays the number of documents in the collection `school`:

* The database name will be passed as option of `mongo` command

```scss
guillaume@ubuntu:~/$ cat 5-count | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
1
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `5-count`

---

### 6. Update <a name='subparagraph6'></a>

Write a script that adds a new attribute to a document in the collection `school`:

* The script should update only document with `name="Holberton school"` (all of them)
* The update should add the attribute `address` with the value "972 Mission street"
* The database name will be passed as option of `mongo` command

```scss
guillaume@ubuntu:~/$ cat 6-update | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
WriteResult({ "nMatched" : 1, "nUpserted" : 0, "nModified" : 1 })
bye
guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ cat 4-match | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
{ "_id" : ObjectId("5a8fad532b69437b63252406"), "name" : "Holberton school", "address" : "972 Mission street" }
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `6-update`

---

### 7. Delete by match <a name='subparagraph7'></a>

Write a script that deletes all documents with `name="Holberton school"` in the collection `school`:

* The database name will be passed as option of `mongo` command

```scss
guillaume@ubuntu:~/$ cat 7-delete | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
{ "acknowledged" : true, "deletedCount" : 1 }
bye
guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ cat 4-match | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `7-delete`

---

### 8. List all documents in Python <a name='subparagraph8'></a>

Write a Python function that lists all documents in a collection:

* Prototype: `def list_all(mongo_collection):`
* Return an empty list if no document in the collection
* `mongo_collection` will be the `pymongo` collection object

```ruby
guillaume@ubuntu:~/$ cat 8-main.py
#!/usr/bin/env python3
""" 8-main """
from pymongo import MongoClient
list_all = __import__('8-all').list_all

if __name__ == "__main__":
    client = MongoClient('mongodb://127.0.0.1:27017')
    school_collection = client.my_db.school
    schools = list_all(school_collection)
    for school in schools:
        print("[{}] {}".format(school.get('_id'), school.get('name')))

guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ ./8-main.py
[5a8f60cfd4321e1403ba7ab9] Holberton school
[5a8f60cfd4321e1403ba7aba] UCSD
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `8-all.py`

---

### 9. Insert a document in Python <a name='subparagraph9'></a>

Write a Python function that inserts a new document in a collection based on `kwargs`:

* Prototype: `def insert_school(mongo_collection, **kwargs):`
* `mongo_collection` will be the `pymongo` collection object
* Returns the new `_id`

```ruby
guillaume@ubuntu:~/$ cat 9-main.py
#!/usr/bin/env python3
""" 9-main """
from pymongo import MongoClient
list_all = __import__('8-all').list_all
insert_school = __import__('9-insert_school').insert_school

if __name__ == "__main__":
    client = MongoClient('mongodb://127.0.0.1:27017')
    school_collection = client.my_db.school
    new_school_id = insert_school(school_collection, name="UCSF", address="505 Parnassus Ave")
    print("New school created: {}".format(new_school_id))

    schools = list_all(school_collection)
    for school in schools:
        print("[{}] {} {}".format(school.get('_id'), school.get('name'), school.get('address', "")))

guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ ./9-main.py
New school created: 5a8f60cfd4321e1403ba7abb
[5a8f60cfd4321e1403ba7ab9] Holberton school
[5a8f60cfd4321e1403ba7aba] UCSD
[5a8f60cfd4321e1403ba7abb] UCSF 505 Parnassus Ave
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `9-insert_school.py`

---

### 10. Change school topics <a name='subparagraph10'></a>

Write a Python function that changes all topics of a school document based on the name:

* Prototype: `def update_topics(mongo_collection, name, topics):`
* `mongo_collection` will be the `pymongo` collection object
* `name` (string) will be the school name to update
* `topics` (list of strings) will be the list of topics approached in the school

```ruby
guillaume@ubuntu:~/$ cat 10-main.py
#!/usr/bin/env python3
""" 10-main """
from pymongo import MongoClient
list_all = __import__('8-all').list_all
update_topics = __import__('10-update_topics').update_topics

if __name__ == "__main__":
    client = MongoClient('mongodb://127.0.0.1:27017')
    school_collection = client.my_db.school
    update_topics(school_collection, "Holberton school", ["Sys admin", "AI", "Algorithm"])

    schools = list_all(school_collection)
    for school in schools:
        print("[{}] {} {}".format(school.get('_id'), school.get('name'), school.get('topics', "")))

    update_topics(school_collection, "Holberton school", ["iOS"])

    schools = list_all(school_collection)
    for school in schools:
        print("[{}] {} {}".format(school.get('_id'), school.get('name'), school.get('topics', "")))

guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ ./10-main.py
[5a8f60cfd4321e1403ba7abb] UCSF 
[5a8f60cfd4321e1403ba7aba] UCSD 
[5a8f60cfd4321e1403ba7ab9] Holberton school ['Sys admin', 'AI', 'Algorithm']
[5a8f60cfd4321e1403ba7abb] UCSF 
[5a8f60cfd4321e1403ba7aba] UCSD 
[5a8f60cfd4321e1403ba7ab9] Holberton school ['iOS']
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `10-update_topics.py`

---

### 11. Where can I learn Python? <a name='subparagraph11'></a>

Write a Python function that returns the list of school having a specific topic:

* Prototype: `def schools_by_topic(mongo_collection, topic):`
* `mongo_collection` will be the `pymongo` collection object
* `topic` (string) will be topic searched

```ruby
guillaume@ubuntu:~/$ cat 11-main.py
#!/usr/bin/env python3
""" 11-main """
from pymongo import MongoClient
list_all = __import__('8-all').list_all
insert_school = __import__('9-insert_school').insert_school
schools_by_topic = __import__('11-schools_by_topic').schools_by_topic

if __name__ == "__main__":
    client = MongoClient('mongodb://127.0.0.1:27017')
    school_collection = client.my_db.school

    j_schools = [
        { 'name': "Holberton school", 'topics': ["Algo", "C", "Python", "React"]},
        { 'name': "UCSF", 'topics': ["Algo", "MongoDB"]},
        { 'name': "UCLA", 'topics': ["C", "Python"]},
        { 'name': "UCSD", 'topics': ["Cassandra"]},
        { 'name': "Stanford", 'topics': ["C", "React", "Javascript"]}
    ]
    for j_school in j_schools:
        insert_school(school_collection, **j_school)

    schools = schools_by_topic(school_collection, "Python")
    for school in schools:
        print("[{}] {} {}".format(school.get('_id'), school.get('name'), school.get('topics', "")))

guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ ./11-main.py
[5a90731fd4321e1e5a3f53e3] Holberton school ['Algo', 'C', 'Python', 'React']
[5a90731fd4321e1e5a3f53e5] UCLA ['C', 'Python']
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `11-schools_by_topic.py`

---

### 12. Log stats <a name='subparagraph12'></a>

Write a Python script that provides some stats about Nginx logs stored in MongoDB:

* Database: `logs`
* Collection: `nginx`
* Display (same as the example):
* first line: `x logs` where `x` is the number of documents in this collection
* second line: `Methods:`
* 5 lines with the number of documents with the `method` = `["GET", "POST", "PUT", "PATCH", "DELETE"]` in this order (see example below - warning: it's a tabulation before each line)
* one line with the number of documents with:
`method=GET`
`path=/status`

You can use this dump as data sample: dump.zip

The output of your script **must be exactly the same as the example**

```ruby
guillaume@ubuntu:~/$ curl -o dump.zip -s "https://s3.eu-west-3.amazonaws.com/hbtn.intranet.project.files/holbertonschool-webstack/411/dump.zip"
guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ unzip dump.zip
Archive:  dump.zip
   creating: dump/
   creating: dump/logs/
  inflating: dump/logs/nginx.metadata.json  
  inflating: dump/logs/nginx.bson    
guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ mongorestore dump
2018-02-23T20:12:37.807+0000    preparing collections to restore from
2018-02-23T20:12:37.816+0000    reading metadata for logs.nginx from dump/logs/nginx.metadata.json
2018-02-23T20:12:37.825+0000    restoring logs.nginx from dump/logs/nginx.bson
2018-02-23T20:12:40.804+0000    [##......................]  logs.nginx  1.21MB/13.4MB  (9.0%)
2018-02-23T20:12:43.803+0000    [#####...................]  logs.nginx  2.88MB/13.4MB  (21.4%)
2018-02-23T20:12:46.803+0000    [#######.................]  logs.nginx  4.22MB/13.4MB  (31.4%)
2018-02-23T20:12:49.803+0000    [##########..............]  logs.nginx  5.73MB/13.4MB  (42.7%)
2018-02-23T20:12:52.803+0000    [############............]  logs.nginx  7.23MB/13.4MB  (53.8%)
2018-02-23T20:12:55.803+0000    [###############.........]  logs.nginx  8.53MB/13.4MB  (63.5%)
2018-02-23T20:12:58.803+0000    [#################.......]  logs.nginx  10.1MB/13.4MB  (74.9%)
2018-02-23T20:13:01.803+0000    [####################....]  logs.nginx  11.3MB/13.4MB  (83.9%)
2018-02-23T20:13:04.803+0000    [######################..]  logs.nginx  12.8MB/13.4MB  (94.9%)
2018-02-23T20:13:06.228+0000    [########################]  logs.nginx  13.4MB/13.4MB  (100.0%)
2018-02-23T20:13:06.230+0000    no indexes to restore
2018-02-23T20:13:06.231+0000    finished restoring logs.nginx (94778 documents)
2018-02-23T20:13:06.232+0000    done
guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ ./12-log_stats.py 
94778 logs
Methods:
    method GET: 93842
    method POST: 229
    method PUT: 0
    method PATCH: 0
    method DELETE: 0
47415 status check
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `12-log_stats.py`

---

### 13. Regex filter <a name='subparagraph13'></a>

Write a script that lists all documents with `name` starting by `Holberton` in the collection `school`:

* The database name will be passed as option of `mongo` command

```scss
guillaume@ubuntu:~/$ cat 100-find | mongo my_db
MongoDB shell version v3.6.3
connecting to: mongodb://127.0.0.1:27017/my_db
MongoDB server version: 3.6.3
{ "_id" : ObjectId("5a90731fd4321e1e5a3f53e3"), "name" : "Holberton school" }
{ "_id" : ObjectId("5a90731fd4321e1e5a3f53e3"), "name" : "Holberton School" }
{ "_id" : ObjectId("5a90731fd4321e1e5a3f53e3"), "name" : "Holberton-school" }
bye
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `100-find`

---

### 14. Top students <a name='subparagraph14'></a>

Write a Python function that returns all students sorted by average score:

* Prototype: `def top_students(mongo_collection):`
* `mongo_collection` will be the `pymongo` collection object
* The top must be ordered
* The average score must be part of each item returns with key = `averageScore`

```csharp
guillaume@ubuntu:~/$ cat 101-main.py
#!/usr/bin/env python3
""" 101-main """
from pymongo import MongoClient
list_all = __import__('8-all').list_all
insert_school = __import__('9-insert_school').insert_school
top_students = __import__('101-students').top_students

if __name__ == "__main__":
    client = MongoClient('mongodb://127.0.0.1:27017')
    students_collection = client.my_db.students

    j_students = [
        { 'name': "John", 'topics': [{ 'title': "Algo", 'score': 10.3 },{ 'title': "C", 'score': 6.2 }, { 'title': "Python", 'score': 12.1 }]},
        { 'name': "Bob", 'topics': [{ 'title': "Algo", 'score': 5.4 },{ 'title': "C", 'score': 4.9 }, { 'title': "Python", 'score': 7.9 }]},
        { 'name': "Sonia", 'topics': [{ 'title': "Algo", 'score': 14.8 },{ 'title': "C", 'score': 8.8 }, { 'title': "Python", 'score': 15.7 }]},
        { 'name': "Amy", 'topics': [{ 'title': "Algo", 'score': 9.1 },{ 'title': "C", 'score': 14.2 }, { 'title': "Python", 'score': 4.8 }]},
        { 'name': "Julia", 'topics': [{ 'title': "Algo", 'score': 10.5 },{ 'title': "C", 'score': 10.2 }, { 'title': "Python", 'score': 10.1 }]}
    ]
    for j_student in j_students:
        insert_school(students_collection, **j_student)

    students = list_all(students_collection)
    for student in students:
        print("[{}] {} - {}".format(student.get('_id'), student.get('name'), student.get('topics')))

    top_students = top_students(students_collection)
    for student in top_students:
        print("[{}] {} => {}".format(student.get('_id'), student.get('name'), student.get('averageScore')))

guillaume@ubuntu:~/$ 
guillaume@ubuntu:~/$ ./101-main.py
[5a90776bd4321e1ec94fc408] John - [{'title': 'Algo', 'score': 10.3}, {'title': 'C', 'score': 6.2}, {'title': 'Python', 'score': 12.1}]
[5a90776bd4321e1ec94fc409] Bob - [{'title': 'Algo', 'score': 5.4}, {'title': 'C', 'score': 4.9}, {'title': 'Python', 'score': 7.9}]
[5a90776bd4321e1ec94fc40a] Sonia - [{'title': 'Algo', 'score': 14.8}, {'title': 'C', 'score': 8.8}, {'title': 'Python', 'score': 15.7}]
[5a90776bd4321e1ec94fc40b] Amy - [{'title': 'Algo', 'score': 9.1}, {'title': 'C', 'score': 14.2}, {'title': 'Python', 'score': 4.8}]
[5a90776bd4321e1ec94fc40c] Julia - [{'title': 'Algo', 'score': 10.5}, {'title': 'C', 'score': 10.2}, {'title': 'Python', 'score': 10.1}]
[5a90776bd4321e1ec94fc40a] Sonia => 13.1
[5a90776bd4321e1ec94fc40c] Julia => 10.266666666666666
[5a90776bd4321e1ec94fc408] John => 9.533333333333333
[5a90776bd4321e1ec94fc40b] Amy => 9.366666666666665
[5a90776bd4321e1ec94fc409] Bob => 6.066666666666667
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `101-students.py`

---

### 15. Log stats - new version <a name='subparagraph15'></a>

Improve `12-log_stats.py` by adding the top 10 of the most present IPs in the collection `nginx` of the database `logs`:

* The IPs top must be sorted (like the example below)

```yaml
guillaume@ubuntu:~/$ ./102-log_stats.py 
94778 logs
Methods:
    method GET: 93842
    method POST: 229
    method PUT: 0
    method PATCH: 0
    method DELETE: 0
47415 status check
IPs:
    172.31.63.67: 15805
    172.31.2.14: 15805
    172.31.29.194: 15805
    69.162.124.230: 529
    64.124.26.109: 408
    64.62.224.29: 217
    34.207.121.61: 183
    47.88.100.4: 166
    45.249.84.250: 160
    216.244.66.228: 150
guillaume@ubuntu:~/$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `NoSQL`
* File: `102-log_stats.py`

---


## Authors
Ksyv - [GitHub Profile](https://github.com/ksyv)
