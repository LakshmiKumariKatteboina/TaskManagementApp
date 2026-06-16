const express = require("express");
const { PrismaClient } = require("@prisma/client");
const authMiddleware = require("../middleware/authMiddleware");

const prisma = new PrismaClient();
const router = express.Router();

router.use(authMiddleware);

// Create Task
router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      dueDate
    } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status,
        priority,
        dueDate: new Date(dueDate),
        userId: req.user.id
      }
    });

    res.status(201).json(task);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
});

// Get Tasks
router.get("/", async (req, res) => {
  try {
    let { search, status, page = 1, limit = 5 } = req.query;

    page = Number(page);
    limit = Number(limit);

    const where = {
      userId: req.user.id,

      ...(status ? { status } : {}),

      ...(search
        ? {
            OR: [
              {
                title: {
                  contains: search,
                  mode: "insensitive",
                },
              },
              {
                description: {
                  contains: search,
                  mode: "insensitive",
                },
              },
            ],
          }
        : {}),
    };

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.task.count({ where }),
    ]);

    res.json({
      tasks,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});
// Delete Task
router.delete("/:id", async (req, res) => {
  try {
    await prisma.task.delete({
      where: {
        id: Number(req.params.id)
      }
    });

    res.json({
      message: "Task deleted"
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
});
// Edit Task
router.get("/:id", async (req, res) => {
  try {
    const task = await prisma.task.findFirst({
      where: {
        id: Number(req.params.id),
        userId: req.user.id,
      },
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});
router.patch("/:id", async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;

    const task = await prisma.task.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        title,
        description,
        status,
        priority,
      },
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});
module.exports = router;