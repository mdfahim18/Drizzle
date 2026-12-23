import "dotenv/config";

export const env = {
	PORT: Number(process.env.PORT ?? 9000),
};
