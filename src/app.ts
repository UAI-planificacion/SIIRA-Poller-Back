import fastify, { FastifyInstance } from "fastify";

import { healthRoutes }     from "./routes/health";
import { quotaRoutes }      from "./routes/quota";
import { enrollmentRoutes } from "./routes/enrollment";


export const buildApp = (): FastifyInstance => {
	const app = fastify( {
		logger					: process.env.NODE_ENV !== "production",
		connectionTimeout		: 5000,
		keepAliveTimeout		: 60000,
		maxParamLength			: 100
	});

	app.register( healthRoutes );
	app.register( quotaRoutes );
	app.register( enrollmentRoutes );

	return app;
};
