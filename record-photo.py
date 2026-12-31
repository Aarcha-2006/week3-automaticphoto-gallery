import json
import boto3
import urllib.parse
from datetime import datetime, timezone

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('photos')

def lambda_handler(event, context):
    for record in event['Records']:
        key = urllib.parse.unquote_plus(
            record['s3']['object']['key']
        )

        photo_id = key.split('/')[-1]
        size = record['s3']['object'].get('size', 0)

        table.put_item(
            Item={
                'photoId': photo_id,
                'key': key,
                'size': size,
                'uploadTime': datetime.now(
                    timezone.utc
                ).isoformat()
            }
        )

    return {
        'statusCode': 200,
        'body': json.dumps('Photo recorded successfully')
    }