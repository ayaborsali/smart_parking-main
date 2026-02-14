// Il sert à fournir au frontend les dernières alertes (success, warning, error) stockées dans MongoDB, avec un nombre limité et triées par date décroissante.
router.get('/alerts', async (req, res) => {
  try {
    const { limit = 3 } = req.query;
    const alerts = await Alert.find()
      .limit(parseInt(limit))
      .sort({ timestamp: -1 });

    res.json({ alerts });
  } catch (error) {
    res.status (500).json({ message: error.message });
  }
});