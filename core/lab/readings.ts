// What the word machine can read. These are short, original texts written for this site. They share
// plenty of ordinary words on purpose, so mixing two of them gives sentences like "Stir the
// treasure until it is golden."

export interface Reading {
  id: string;
  name: string;
  about: string;
  text: string;
}

export const READINGS: Reading[] = [
  {
    id: "pirates",
    name: "Pirate tales",
    about: "Ships, maps and a parrot",
    text: `The captain looked at the sea and smiled. The sea was calm and the wind was warm. The crew pulled the rope and the ship began to move. The ship sailed past the island and into the fog. A parrot sat on the captain and sang a loud song. The parrot was never quiet at night. The captain found an old map in a bottle. The map was wet and torn at the corner. A red line on the map went over the hill and into a dark cave. The crew walked over the hill and looked for the cave. The cave was cold and full of bats. Inside the cave was a box of gold. The gold was hot in the sun. The captain put the gold in a sack and ran to the ship. A storm hit the ship in the middle of the night. The wind was loud and the waves were high. The crew held on to the rope until the storm was over. In the morning the sea was calm again. The cook made a big pot of soup for the crew. The soup was too salty and the parrot laughed. The captain hid the treasure under a tall tree. The treasure was safe until the parrot told everyone. A small boat came out of the fog. The boat was full of hungry pirates. The pirates wanted the soup and not the gold. The captain gave the pirates a bowl of soup and a map. The pirates smiled and sailed into the night. The parrot looked at the moon and sang to the sea. The crew slept on the deck until the sun was high. The captain drew a new map and hid it in a boot. The boot was old and full of sand. The ship turned slowly and sailed to the next island. The next island was full of monkeys. A monkey took the captain by the hat and ran up a tree. The crew laughed until the tree fell over. The captain wants a new hat and a quiet parrot.`,
  },
  {
    id: "cooking",
    name: "Cookbook",
    about: "Soup, bread and pancakes",
    text: `Put the butter in the pan and wait until it is hot. Add the flour and stir slowly until the mix is smooth. Pour the milk into the bowl and add a pinch of salt. Stir the soup until it is thick and golden. Cut the carrots into small pieces and put the pieces in the pot. Cook the soup for ten minutes and taste it. The soup is ready when the carrots are soft. Mix the eggs and the sugar in a big bowl. Pour the mix into the hot pan and wait for small bubbles. Turn the pancake over and cook it until it is golden. Put the pancake on a warm plate and add butter. Wash the rice and put it in a pot of cold water. Cook the rice slowly until the water is gone. Leave the bread in a warm place until it is twice as big. Put the bread in the oven and wait until the top is brown. The bread is ready when it sounds empty. Cut the bread slowly and add butter and salt. Add the cheese to the hot soup and stir. Melt the chocolate in a small pot and stir it slowly. Pour the chocolate over the cake and leave it until it is cold. Chop the apples and add a pinch of sugar. Put the apples in the oven until the apples are soft and golden. Taste the sauce and add salt if it is too sweet. Stir the sauce until it is smooth and pour it over the rice. Put the cookies on a plate and leave a small space between them. Cook the cookies until the corner is brown. Leave the cookies on the plate until they are cold. Pour the cold milk into a tall glass. Add the beans to the pot and cook until the beans are soft. Put the salad in a big bowl and mix it with your hands. Wash your hands and the bowl when the soup is ready.`,
  },
  {
    id: "weather",
    name: "Weather",
    about: "Rain, wind and sunshine",
    text: `The morning will be cold and the wind will be strong. A storm will move over the hill and into the valley. Rain will fall in the afternoon and turn to snow at night. The sun will be hot in the middle of the day. Expect a warm wind from the south and a chance of rain. The fog will be thick until the sun is high. The sea will be calm in the morning and rough at night. Expect small waves near the island. Clouds will move slowly over the city. A cold front will bring heavy snow to the hills. The snow will be deep in the valley. Leave early if you have to drive in the fog. The rain will stop in the evening and the sky will be clear. Expect a clear night and a bright moon. The night will be quiet and cold. Take a warm coat and wait until the storm is over. The wind will turn and the waves will be high. A small boat should stay near the island until the wind is calm. The afternoon will be sunny and warm. Expect thick clouds in the evening and a chance of thunder. Thunder will be loud in the middle of the night. The storm will be over in the morning. The next day will be dry and bright. The river is high after ten days of rain. Water will cover the road near the river. The road will be closed until the water is gone. Ice will cover the road at night. Drive slowly and leave a big space between cars. The weekend will be hot and dry. Put on a hat and drink cold water. A light rain will cool the city on Sunday. The wind will be soft and the sky will be golden in the evening.`,
  },
  {
    id: "robot",
    name: "A robot's diary",
    about: "Beeps, batteries and a cat",
    text: `Today the robot woke up and looked at the sun. The sun was bright and the battery was full. The robot rolled slowly into the kitchen and beeped. A cat was asleep on the warm charger. The robot waited until the cat was gone. The cat was not gone at noon. The robot asked the cat to move and the cat looked at the wall. The robot made a map of the kitchen. The map was full of chairs. The robot hit a chair and turned to the left. Inside the box was a small sock. The robot put the sock in a safe place and beeped twice. The people laughed and the robot was happy. A loud song came out of the robot at night. The people were not happy. The robot counted ten spoons and one shoe. The shoe was old and full of sand. The robot cleaned the floor until the floor was bright. The cat walked over the clean floor with wet feet. The robot cleaned the floor again. In the afternoon the battery was low and the robot was slow. The robot rolled to the charger and the cat was asleep on it. The robot sat next to the cat and waited. The night was quiet and the moon was high. The robot looked at the moon and wrote a poem. The poem was short and full of numbers. The cat sat on the poem. Today the robot learned to open the door. The people closed the door and the robot opened it again. The robot wants a hat and a quiet cat. The robot put a hat on the cat and ran. The cat hid the hat under a tall chair. The robot gave the cat a bowl of cold milk. The cat smiled and moved to the left. The robot was full of joy and half full of battery.`,
  },
];
