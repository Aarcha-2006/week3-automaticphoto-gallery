AWS Automatic Photo Gallery – Week 3

Project Overview

A cloud-based automatic photo gallery built using AWS services. Users can upload photos, and the gallery automatically displays uploaded images.

AWS Services Used

- Amazon S3 – Stores uploaded photos and hosts the website.
- AWS Lambda – Processes uploaded photos and retrieves photo details.
- Amazon DynamoDB – Stores photo metadata.
- Amazon API Gateway – Provides API endpoints.
- IAM – Manages permissions between AWS services.

Features

- Secure photo uploads using presigned URLs.
- Private S3 storage for uploaded photos.
- Automatic photo metadata storage in DynamoDB.
- API-based photo retrieval.
- Automatic display of uploaded photos in the gallery.

API Endpoints

- "POST /upload-url" – Generates a secure upload URL.
- "GET /photos" – Retrieves uploaded photo details.

Project Status

Completed – Week 3.

Learning Outcome

Learned how to integrate S3, Lambda, DynamoDB, and API Gateway to build a serverless application on AWS.
