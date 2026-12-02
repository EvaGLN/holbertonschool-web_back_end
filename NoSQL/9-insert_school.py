#!/usr/bin/env python3
"""9. Insert a document in Python"""


def insert_school(mongo_collection, **kwargs):
    """Return the id of a new document inserted in a collection"""
    return mongo_collection.insert_one(kwargs).inserted_id
