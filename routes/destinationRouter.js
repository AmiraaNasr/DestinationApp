const express = require('express');
const Destination = require('../models/destination');

const destinationRouter = express.Router();

// POST /destination/add - Add a new destination
destinationRouter.post('/add', async (req, res) => {
  try {
    const newDestination = new Destination(req.body);
    const result = await newDestination.save();
    res.status(200).send({ destination: result, msg: 'Destination added successfully' });
  } catch (error) {
    res.status(400).send({ msg: 'Destination not added', error });
  }
});

// GET /destination - Get all destinations
destinationRouter.get('/', async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).send({ destinations: destinations, msg: 'Destinations loaded successfully' });
  } catch (error) {
    res.status(400).send({ msg: 'Destinations not found', error });
  }
});

// GET /destination/:id - Get one destination by its MongoDB _id
destinationRouter.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).send({ msg: 'Destination not found' });
    }
    res.status(200).send({ destination: destination, msg: 'Destination loaded successfully' });
  } catch (error) {
    res.status(400).send({ msg: 'Destination not found', error });
  }
});

// PUT /destination/:id - Update a destination by its MongoDB _id
destinationRouter.put('/:id', async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { returnDocument: 'after' }
    );
    if (!destination) {
      return res.status(404).send({ msg: 'Destination not found' });
    }
    res.status(200).send({ destination: destination, msg: 'Destination updated successfully' });
  } catch (error) {
    res.status(400).send({ msg: 'Destination not updated', error });
  }
});

// DELETE /destination/:id - Delete a destination by its MongoDB _id
destinationRouter.delete('/:id', async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).send({ msg: 'Destination not found' });
    }
    res.status(200).send({ msg: 'Destination deleted successfully' });
  } catch (error) {
    res.status(400).send({ msg: 'Destination not deleted', error });
  }
});

module.exports = destinationRouter;
