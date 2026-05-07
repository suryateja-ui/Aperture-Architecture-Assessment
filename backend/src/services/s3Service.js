const { S3Client, ListObjectsV2Command, GetObjectCommand } = require('@aws-sdk/client-s3');

const supportedImagePattern = /\.(jpe?g|png|gif|webp|bmp|tiff)$/i;

const getS3Client = () => {
  const region = process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || 'us-east-1';
  return new S3Client({ region });
};

const streamToBuffer = async (stream) => {
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
};

const listImageKeys = async (bucket, prefix = '') => {
  const client = getS3Client();
  const keys = [];
  let continuationToken;

  do {
    const command = new ListObjectsV2Command({
      Bucket: bucket,
      Prefix: prefix,
      ContinuationToken: continuationToken
    });
    const response = await client.send(command);

    if (response.Contents) {
      response.Contents.forEach((item) => {
        if (item.Key && supportedImagePattern.test(item.Key)) {
          keys.push(item.Key);
        }
      });
    }

    continuationToken = response.IsTruncated ? response.NextContinuationToken : undefined;
  } while (continuationToken);

  return keys;
};

const getObjectBuffer = async (bucket, key) => {
  const client = getS3Client();
  const command = new GetObjectCommand({ Bucket: bucket, Key: key });
  const response = await client.send(command);

  if (!response.Body) {
    throw new Error(`S3 object body is empty for ${key}`);
  }

  return streamToBuffer(response.Body);
};

const fetchS3Images = async (bucket, prefix = '') => {
  const keys = await listImageKeys(bucket, prefix);
  const images = [];

  for (const key of keys) {
    const buffer = await getObjectBuffer(bucket, key);
    images.push({ key, buffer });
  }

  return images;
};

module.exports = {
  fetchS3Images
};
