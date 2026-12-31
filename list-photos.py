import json
import boto3
from botocore.exceptions import ClientError

dynamodb = boto3.resource('dynamodb')
s3 = boto3.client('s3')

table = dynamodb.Table('photos')
BUCKET_NAME = 'aarcha-private-uploads-2026'

def lambda_handler(event, context):
    try:
        response = table.scan()
        photos = []

        for item in response.get('Items', []):
            url = s3.generate_presigned_url(
                'get_object',
                Params={
                    'Bucket': BUCKET_NAME,
                    'Key': item['key']
                },
                ExpiresIn=3600
            )

            photos.append({
                'photoId': item['photoId'],
                'key': item['key'],
                'size': int(item['size']),
                'uploadTime': item['uploadTime'],
                'url': url
            })

        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps(photos)
        }

    except ClientError as e:
        print('AWS error:', str(e))
        return {
            'statusCode': 500,
            'headers': {'Access-Control-Allow-Origin': '*'},
            'body': json.dumps({'error': 'Unable to load photos'})
        }