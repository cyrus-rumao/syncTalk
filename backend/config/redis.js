import Redis from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

export const redis = new Redis(process.env.REDIS_URL);

// console.log(process.env.REDIS_URI);

// export async function setRedis(...args) {
// 	const response = await fetch(
// 		`${process.env.UPSTASH_REDIS_REST_URL}/${set}/${args.join('/')}`,
// 		{
// 			headers: {
// 				Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
// 			},
// 			cache: 'no-store',
// 		}
// 	);
// 	if (response.status !== 200) {
// 		throw new Error(`Error fetching Redis command: ${response.statusText}`);
// 	}
// 	const data = await response.json();
// 	return data.result;
// }

// export async function getRedis(...args) {
// 	const response = await fetch(
// 		`${process.env.UPSTASH_REDIS_REST_URL}/${get}/${args.join('/')}`,
// 		{
// 			headers: {
// 				Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
// 			},
// 			cache: 'no-store',
// 		}
// 	);
// 	if (response.status !== 200) {
// 		throw new Error(`Error fetching Redis command: ${response.statusText}`);
// 	}
// 	const data = await response.json();
// 	return data.result;
// }

// export async function delRedis(...args) {
// 	const response = await fetch(
// 		`${process.env.UPSTASH_REDIS_REST_URL}/${del}/${args.join('/')}`,
// 		{
// 			headers: {
// 				Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
// 			},
// 			cache: 'no-store',
// 		}
// 	);
// 	if (response.status !== 200) {
// 		throw new Error(`Error fetching Redis command: ${response.statusText}`);
// 	}
// 	const data = await response.json();
// 	return data.result;
// }
