<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tools - Admin</title>
    <link rel="stylesheet" href="tools.css">
</head>
<body>
<!-- HEADER -->
<header id="home">
  <nav class="fade-in">
      <div class="logo fade-in">
          <img src="../../../public/images/shared/logo.png" alt="Logo" loading="lazy">
      </div>
      <div class="menu fade-in">
          <a href="../requests/requests.html">Requests</a>
          <a href="tools.php" class="active">Tools</a>
          <a href="../users/users.html">Users</a>
          <a href="../messages/msg_list.html">Messages</a>
          <a href="../appointment/appointment.php">Appointment</a>
      </div>
      <div class="logOut">
          <a href="../../../controller/shared/logouat.php" id="logout-btn">LogOut</a>
      </div>
      <div class="mobile-menu-btn">
          <i class="fas fa-bars"></i>
      </div>
  </nav>
</header>

<main>
    <h1>Tools</h1>
    <section class="dashboard">

        <div class="top-bar">
            <div class="filter-section">
                <label for="filter">Filter by disability type:</label>
                <select id="filter">
                    <option value="all">All</option>
                    <option value="motor">Motor</option>
                    <option value="visual">Visual</option>
                    <option value="hearing">Hearing</option>
                </select>
            </div>

            <div class="actions-top">
                <button class="add-newtool-btn"> +Add new tool</button>
            </div>
        </div>

        <!-- TABLE -->
        <table>
            <thead>
                <tr>
                    <th>Picture</th>
                    <th>Tool</th>
                    <th>Quantity</th>
                    <th>Disability Type</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php
                $conn = new mysqli("localhost", "root", "", "onaaph");
                if ($conn->connect_error) {
                    die("Connexion échouée : " . $conn->connect_error);
                }

                $sql = "SELECT * FROM tool ORDER BY toolID DESC";
                $result = $conn->query($sql);
                while ($row = $result->fetch_assoc()):
                ?>
                <tr>
                    <td><img src="<?= htmlspecialchars($row['imageUrl']) ?>" alt="pic" width="60"></td>
                    <td><?= htmlspecialchars($row['name']) ?></td>
                    <td><?= intval($row['quantity']) ?></td>
                    <td><?= htmlspecialchars($row['disabilityType']) ?></td>
                    <td>
                        <button class="btn-edit">✍🏻</button>
                        <a href="../../../controller/admin/delete_tool.php?id=<?= $row['toolID'] ?>" onclick="return confirm('Are you sure?')">
                            <button class="btn-delete">🗑️</button>
                        </a>
                    </td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
    </section>
</main>

<!-- MODAL FORM -->
<div id="tool-form-modal" style="display: none;" class="modal">
    <div class="form-container">
      <h2 id="tool-form-title">Add New Tool</h2>
      <form id="tool-form" method="POST" action="../../../controller/admin/save_tool.php">
        <label for="toolImage">Picture URL:</label>
        <input type="url" id="toolImage" name="toolImage" required>

        <label for="toolName">Tool Name:</label>
        <input type="text" id="toolName" name="toolName" required>

        <label for="quantity">Quantity:</label>
        <input type="number" id="quantity" name="quantity" min="1" value="1" required>

        <label for="toolDisabilityType">Disability Type:</label>
        <select id="toolDisabilityType" name="toolDisabilityType" required>
          <option value="motor">Motor</option>
          <option value="visual">Visual</option>
          <option value="hearing">Hearing</option>
        </select>

        <div class="form-actions">
          <button type="submit" id="submitTool">Save</button>
          <button type="button" id="close-tool-form">Cancel</button>
        </div>
      </form>
    </div>
</div>

<!-- JS -->
<script>
document.querySelector('.add-newtool-btn').addEventListener('click', () => {
    document.getElementById('tool-form-modal').style.display = 'flex';
});

document.getElementById('close-tool-form').addEventListener('click', () => {
    document.getElementById('tool-form-modal').style.display = 'none';
});

window.addEventListener('click', function (e) {
    const modal = document.getElementById('tool-form-modal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
</script>
</body>
</html>
