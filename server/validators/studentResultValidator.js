const Joi = require("joi");

const scoreSchema = Joi.number().min(0);
const studentScoresSchema = Joi.object({
    student_id: Joi.number().integer().required(),
    ca_score: scoreSchema.allow(null),
    exam_score: scoreSchema.allow(null)
}).or("ca_score", "exam_score");

const createResultSchema = Joi.object({
    student_id: Joi.number().integer().required(),
    teacher_assignment_id: Joi.number().integer().required(),
    session_id: Joi.number().integer().required(),
    term_id: Joi.number().integer().required(),
    ca_score: scoreSchema.allow(null),
    exam_score: scoreSchema.allow(null)
}).or("ca_score", "exam_score");

const createBulkResultsSchema = Joi.object({
    teacher_assignment_id: Joi.number().integer().required(),
    session_id: Joi.number().integer().required(),
    term_id: Joi.number().integer().required(),
    results: Joi.array().items(studentScoresSchema).min(1).required()
});

module.exports = { createResultSchema, createBulkResultsSchema };
