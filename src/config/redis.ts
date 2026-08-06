import { Redis } from "ioredis";

import * as dotenv from "dotenv";


dotenv.config();


const tlsConfig = process.env.REDIS_TLS === "true"
	? {
		servername	: process.env.REDIS_HOST
	}
	: undefined;


const redisOptions = {
	host					: process.env.REDIS_HOST,
	port					: Number( process.env.REDIS_PORT || "6380" ),
	password				: process.env.REDIS_PASSWORD,
	connectTimeout			: 10000,
	maxRetriesPerRequest	: null,
	tls						: tlsConfig,
	retryStrategy			: ( times: number ): number | null => {
		const delay = Math.min( times * 50, 2000 );
		return delay;
	}
};


export const redis = new Redis( redisOptions );


redis.on( "connect", () => {
	console.log( "Redis client connected successfully." );
});


redis.on( "error", ( error ) => {
	console.error( "Redis client error:", error );
});
