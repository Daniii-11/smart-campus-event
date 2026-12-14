<?php

session_start();

if (!isset($_SESSION["department"])) {
    header("Location: events.html");
    exit;
}

$department = $_SESSION["department"];
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Update Event</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <div class="portal-shell">
      <header class="topbar">
        <div class="topbar-inner page-topbar"><div class="page-title"><a class="back-link" href="events.html" aria-label="Back to events">‹</a><h1>Update Event</h1></div></div>
      </header>
      <main class="portal-content">
        <section class="quick-links-card event-form-placeholder">
          <div class="quick-links-title">UPDATE EVENT</div>
          <div class="placeholder-content"><span class="quick-icon green-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14v14H5z"/><path d="M8 3v6M16 3v6M5 11h14M8 15h8M8 18h5"/></svg></span><h2>Welcome, <?= htmlspecialchars($department["name"], ENT_QUOTES, "UTF-8") ?></h2><p>Your department is logged in. The event registration form will be added here next.</p></div>
        </section>
      </main>
    </div>
  </body>
</html>
