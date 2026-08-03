import {
    FastifyInstance,
    FastifyPluginAsync,
    FastifyRequest,
    FastifyReply
} from "fastify";

import { getStudentEnrollmentStatus } from "../services/enrollmentService";


export interface EnrollmentParams {
	studentId	: string;
	periodId	: string;
}


export const enrollmentRoutes: FastifyPluginAsync = async (
    fastify: FastifyInstance
): Promise<void> => {
	fastify.get( "/api/v1/students/:studentId/periods/:periodId/status", async (
		request	: FastifyRequest<{ Params: EnrollmentParams }>,
		reply	: FastifyReply
	): Promise<void> => {
		const { studentId, periodId } = request.params;

		try {
			const enrollmentData = await getStudentEnrollmentStatus( studentId, periodId );

			if ( enrollmentData === null ) {
				return reply.status( 404 ).send( {
					statusCode	: 404,
					error		: "Not Found",
					message		: `Enrollment status not found for student: ${studentId} in period: ${periodId}`
				});
			}

			return reply.status( 200 ).send( enrollmentData );
		} catch ( error ) {
			return reply.status( 500 ).send( {
				statusCode	: 500,
				error		: "Internal Server Error",
				message		: "Failed to retrieve enrollment status"
			});
		}
	});
};
