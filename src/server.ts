import { buildApp } from "./app";

const app   = buildApp();
const port  = Number( process.env.PORT || "4000" );


const start = async () => {
	try {
		await app.listen({
			port	: port,
			host	: "0.0.0.0"
		});
		console.log( `Server is running at http://localhost:${port}` );
	} catch ( error ) {
		app.log.error( error );
		process.exit( 1 );
	}
};

start();
