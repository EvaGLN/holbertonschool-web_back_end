#!/usr/bin/env python3
"""8. List all documents in Python"""


def list_all(mongo_collection):
    """Return the list of all documents or empty if none in collection"""
    return list(mongo_collection.find())
