// Use console.log only for notifications to avoid ANY possible native module issues
export function presentNotification(title: string, body: string) {
  console.log(`🔔 NOTIFICATION: ${title} - ${body}`);
}

// Check low stats and send notifications
export function checkLowStats(pokemon: any) {
  if (!pokemon) return;

  // Stats thresholds
  const CRITICAL_THRESHOLD = 20;

  // Only show one notification at a time
  if (pokemon.hunger <= CRITICAL_THRESHOLD) {
    presentNotification(
      `${pokemon.name} is hungry!`,
      `Your ${pokemon.name} needs food. Feed them soon!`
    );
  } else if (pokemon.happiness <= CRITICAL_THRESHOLD) {
    presentNotification(
      `${pokemon.name} is sad!`,
      `Your ${pokemon.name} needs some playtime!`
    );
  } else if (pokemon.cleanliness <= CRITICAL_THRESHOLD) {
    presentNotification(
      `${pokemon.name} is dirty!`,
      `Your ${pokemon.name} needs to be cleaned!`
    );
  } else if (pokemon.energy <= CRITICAL_THRESHOLD) {
    presentNotification(
      `${pokemon.name} is tired!`,
      `Your ${pokemon.name} needs to rest!`
    );
  } else if (pokemon.health <= 30) {
    presentNotification(
      `${pokemon.name} is unwell!`,
      `Your ${pokemon.name}'s health is low. Take care of all their needs!`
    );
  }
}

// Notify for level up
export function notifyLevelUp(pokemon: any, oldLevel: number) {
  presentNotification(
    "Level Up!",
    `Your ${pokemon.name} has reached level ${pokemon.level}!`
  );
}

// Notify for evolution availability
export function notifyEvolutionAvailable(pokemon: any) {
  presentNotification(
    "Evolution Available!",
    `Your ${pokemon.name} can now evolve!`
  );
}

// Notify for successful evolution
export function notifyEvolution(oldPokemon: any, newPokemon: any) {
  presentNotification(
    "Evolution Complete!",
    `Your ${oldPokemon.name} evolved into ${newPokemon.name}!`
  );
}

// Placeholder functions for compatibility
export function scheduleReminder() {
  console.log("🔔 Reminder scheduled");
}

export function requestNotificationPermissions() {
  console.log("🔔 Notification permissions requested");
  return true;
}

export function scheduleNotification() {
  console.log("🔔 Notification scheduled");
}
