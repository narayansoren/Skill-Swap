import Skill from '../models/Skill.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { getPaginationOptions, buildPaginationMeta } from '../utils/pagination.js';

export const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create(req.body);
    sendSuccess(res, 'Skill created', skill.populate('categoryId', 'name icon'), null, 201);
  } catch (err) { next(err); }
};

export const getAllSkills = async (req, res, next) => {
  try {
    const { search, categoryId } = req.query;
    const options = getPaginationOptions(req.query);
    const filter = {};
    if (search) filter.$text = { $search: search };
    if (categoryId) filter.categoryId = categoryId;

    const result = await Skill.paginate(filter, {
      ...options,
      populate: 'categoryId',
    });
    sendSuccess(res, 'Skills fetched', result.docs, buildPaginationMeta(result));
  } catch (err) { next(err); }
};

export const getSkillById = async (req, res, next) => {
  try {
    const skill = await Skill.findById(req.params.id).populate('categoryId');
    if (!skill) throw ApiError.notFound('Skill not found');
    sendSuccess(res, 'Skill fetched', skill);
  } catch (err) { next(err); }
};

export const updateSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('categoryId');
    if (!skill) throw ApiError.notFound('Skill not found');
    sendSuccess(res, 'Skill updated', skill);
  } catch (err) { next(err); }
};

export const deleteSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) throw ApiError.notFound('Skill not found');
    sendSuccess(res, 'Skill deleted');
  } catch (err) { next(err); }
};
