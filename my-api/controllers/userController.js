const users = [
  { id: '1', name: 'Gemini', email: 'gemini@example.com' },
  { id: '2', name: 'Nova', email: 'nova@example.com' }
];

const getAllUsers = (req, res) => {
  res.status(200).json({
    status: 'success',
    results: users.length,
    data: { users }
  });
};

const getUser = (req, res) => {
  const user = users.find((item) => item.id === req.params.id);
  if (!user) {
    return res.status(404).json({
      status: 'fail',
      message: `User with id ${req.params.id} not found`
    });
  }

  res.status(200).json({
    status: 'success',
    data: { user }
  });
};

const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      status: 'fail',
      message: 'Please provide name and email for the new user'
    });
  }

  const newUser = {
    id: `${users.length + 1}`,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json({
    status: 'success',
    data: { user: newUser }
  });
};

const updateUser = (req, res) => {
  const user = users.find((item) => item.id === req.params.id);
  if (!user) {
    return res.status(404).json({
      status: 'fail',
      message: `User with id ${req.params.id} not found`
    });
  }

  const { name, email } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;

  res.status(200).json({
    status: 'success',
    data: { user }
  });
};

const deleteUser = (req, res) => {
  const userIndex = users.findIndex((item) => item.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({
      status: 'fail',
      message: `User with id ${req.params.id} not found`
    });
  }

  users.splice(userIndex, 1);
  res.status(204).json({
    status: 'success',
    data: null
  });
};

module.exports = {
  getAllUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser
};
