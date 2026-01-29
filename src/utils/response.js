// Utility functions for consistent API responses

const successResponse = (data = null, message = 'Success', statusCode = 200) => {
  return {
    success: true,
    message,
    data,
  };
};

const errorResponse = (message = 'Error', statusCode = 400) => {
  return {
    success: false,
    message,
  };
};

const paginationResponse = (data = [], total = 0, page = 1, limit = 10) => {
  return {
    success: true,
    data,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
    },
  };
};

module.exports = {
  successResponse,
  errorResponse,
  paginationResponse,
};
