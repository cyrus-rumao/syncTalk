import Joi from 'joi';
export const signupvalidation = (req, res, next) => {
	const schema = Joi.object({
		name: Joi.string().min(3).max(50).required(),
		email: Joi.string()
			.email({ tlds: { allow: false } })
			.required(),

		phone: Joi.string()
			.pattern(/^[6-9]\d{9}$/)
			.required(),
		password: Joi.string().min(6).max(20).required(),
	});

	const { error } = schema.validate(req.body);
	if (error) {
		return res.status(400).json({ message: error.message });
	}
	next();
};
export const loginvalidation = (req, res, next) => {
	const schema = Joi.object({
		email: Joi.string()
			.email({ tlds: { allow: false } })
			.required(),
		password: Joi.string().min(6).max(20).required(),
	});
	const accessToken = req.cookies.accessToken;
	if (accessToken) {
		return res.status(201).json({ message: 'Already Authenticated' });
	}
	const { error } = schema.validate(req.body);
	if (error) {
		return res.status(400).json({ message: error.message });
	}
	next();
};
