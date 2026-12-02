#!/usr/bin/env python3
"""12. Log stats"""

from pymongo import MongoClient

METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"]


def log_stats(collection):
    """Provide stats about Nginx logs stored in MongoDB"""
    print("{} logs".format(collection.count_documents({})))
    print("Methods:")
    for method in METHODS:
        count = collection.count_documents({"method": method})
        print("\tmethod {}: {}".format(method, count))
    status = collection.count_documents({"method": "GET", "path": "/status"})
    print("{} status check".format(status))


if __name__ == "__main__":
    client = MongoClient('mongodb://127.0.0.1:27017')
    log_stats(client.logs.nginx)
