import { redis } from "../config/redis";

export interface StudentEnrollmentResponse {
	status		: string;
	updatedAt	: string;
	[ key: string ]	: any;
}

export const getStudentEnrollmentStatus = async (
    studentId: string,
    periodId: string
): Promise<StudentEnrollmentResponse | null> => {
	const rawStatus = await redis.get( `student:enrollment:${studentId}:${periodId}` );

	if ( rawStatus === null ) {
		return null;
	}

	try {
		const parsedStatus = JSON.parse( rawStatus ) as StudentEnrollmentResponse;

        return parsedStatus;
	} catch ( error ) {
		return {
			status		: rawStatus,
			updatedAt	: new Date().toISOString()
		};
	}
};
