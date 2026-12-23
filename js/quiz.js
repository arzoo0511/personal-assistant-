/* Quick recall questions. Each line: step that unlocks it | question | right answer | wrong | wrong | wrong | why.
   Write them in any order: the answers are shuffled on the page. */
const QUIZ = `
StatQuest video 1, then half of CS229 lecture 1|What makes a good machine learning model?|It does well on data it hasn't seen|It fits the training data perfectly|It has the most settings|It takes longest to train|New data is the real exam. Training data is just the homework.
Explore a table of data in the scikit-learn course|In a table for predicting house prices, what is the target?|The price column|The number of rows|The column names|The longest column|The target is what you want to predict. Everything else can be a feature.
StatQuest 9 and 10: fitting a line|How does linear regression pick the best line?|It makes the squared errors as small as possible|It goes through the most points|It joins the first and last points|It makes the slope as steep as possible|Squaring stops errors cancelling out and punishes big misses.
Code linear regression from scratch, part 1|Two predictions are off by 2 and 4. What is the mean squared error?|10|3|6|20|(4 + 16) / 2 = 10.
Code linear regression from scratch, part 2|Your error jumps around and gets bigger while training. What do you try first?|A smaller learning rate|A bigger learning rate|More columns|Fewer rows|The steps are too big, so it keeps leaping over the bottom.
Finish CS229 lecture 2, then StatQuest 56|In gradient descent, which way do you step?|Against the slope|Along the slope|In a random direction|Towards zero|The slope points uphill, and you want to go down.
scikit-learn course: words and numbers in one pipeline|Why put the preparation steps inside a pipeline?|So nothing about the test data leaks into training|So it uses less electricity|So the model has fewer settings|So you can skip testing|The pipeline learns its scaling and categories from training data only.
scikit-learn course: words and numbers in one pipeline|What does one-hot encoding do?|Gives each category its own 0 or 1 column|Sorts the categories by name|Removes rare categories|Turns numbers into words|That way the model doesn't think blue is bigger than red.
StatQuest 2 and 6: testing a model fairly|What does cross-validation do?|Tests the model on several different slices of the data|Trains two different models|Checks the data for typing mistakes|Makes the dataset bigger|Every slice gets a turn as the test, so one lucky split can't fool you.
Code an overfitting model on purpose|Training error is tiny and test error is huge. What's happening?|Overfitting|Underfitting|A perfect model|Too much data|It memorised the noise instead of learning the pattern.
scikit-learn course: overfitting and underfitting|Training error and test error are both high. What's happening?|Underfitting|Overfitting|Data leakage|Nothing is wrong|The model is too simple to catch the pattern.
CS229 lecture 10, second half|What does regularisation do?|Holds the weights back so the model stays simpler|Adds more training data|Speeds up the computer|Removes the target column|It trades a little training accuracy for doing better on new data.
scikit-learn course: validation and learning curves|Training and test scores have met, but both are poor. Would more data help much?|No, try a better model or features|Yes, always|Only if you double it|Only for images|Once the curves meet, extra data adds little. The model itself is the limit.
Code precision and recall by hand|Only 1 in 100 emails is spam, and a model says "not spam" every time. What's its accuracy?|99%|1%|50%|0%|Which is why accuracy is useless for rare things.
Code precision and recall by hand|Of everything the model flagged, how much was right? What is that called?|Precision|Recall|Accuracy|Loss|Recall is the other one: of everything real, how much did it catch?
StatQuest 3 and 4: what counts as correct|A test for a serious illness must not miss sick people. What matters most?|High recall|High precision|A short training time|Low accuracy|Missing someone is worse than a false alarm here.
StatQuest 16 and 17: logistic regression|What does logistic regression give you?|A probability between 0 and 1|Any number at all|A group of similar items|A sorted list|The S-shaped curve squeezes any number into that range.
Code logistic regression from scratch, part 1|What does the sigmoid turn 0 into?|0.5|0|1|-1|Right in the middle: it has no idea either way.
StatQuest 23 and 25: ROC curves and ridge|What does an AUC of 0.5 mean?|No better than guessing|Half the answers are perfect|Excellent|The model is broken in half|1.0 is perfect, and 0.5 is a coin flip.
Code an ROC curve by hand|You lower the cut-off for saying "yes". What happens to recall?|It goes up or stays the same|It goes down|It becomes zero|It can't be known|You say yes more often, so you miss fewer. You also raise more false alarms.
StatQuest 26 and 27: lasso, and ridge against lasso|Which one can shrink a weight all the way to zero?|Lasso|Ridge|Both, always|Neither|So lasso can drop useless columns for you.
StatQuest 46 and 47: decision trees|How does a decision tree choose a split?|It picks the one that leaves the purest groups|It splits every column in half|It picks at random|It asks you|Pure means mostly one answer in each group.
StatQuest 52 and 59: random forests and boosting|How is boosting different from a random forest?|Each new tree fixes the mistakes of the ones before|It uses only one tree|It never overfits|It needs no data|Forest trees grow separately and vote. Boosted trees build on each other.
Compare one tree, a forest and boosting|Why does a forest usually beat a single tree?|Averaging many different trees cancels out their odd mistakes|It is easier to read|It uses less memory|Its trees are all identical|Different trees are wrong in different ways.
Kaggle House Prices: clean the data|You fill missing values with an average. Where should that average come from?|The training data only|All the data, test included|The test data only|The internet|Using the test data leaks answers and makes your score look better than it is.
scikit-learn course: tuning a model's settings|What's wrong with choosing settings using the test set?|The test score stops being honest|It is too slow|Nothing|It deletes the data|You've quietly fitted to the test. Keep it for the very end.

What is a token?|About how does a model see the word "strawberry"?|As one or a few numbered chunks|As ten separate letters|As a picture|As a sound|That's why counting the letters in it is oddly hard.
How does a model learn from the internet?|During pre-training, what is the model practising?|Guessing the next token|Answering customer questions|Copying websites word for word|Searching the web|Everything else grows out of that one game.
What's the difference between a base model and an assistant?|You ask a base model a question. What might it do?|Carry on with more questions|Politely refuse|Search for the answer|Nothing|It continues text, and lists of questions are common on the internet.
Why does AI make things up?|What is the most useful fix for made-up facts?|Give it the source text to answer from|Ask in capital letters|Raise the temperature|Use a shorter question|It's far better at reading something in front of it than at remembering.
What is gradient descent?|What does the learning rate control?|How big each step is|How many layers there are|How much data you use|Which way is up|Too big and it jumps around. Too small and it takes forever.
What is backpropagation?|What does backpropagation work out?|How much each weight added to the error|The best number of layers|The next word|The size of the dataset|Gradient descent then uses those numbers to take a step.
What is attention?|In attention, what is multiplied with the keys to decide who matters?|The queries|The values|The tokens' lengths|The temperature|Query meets key to give a score. The values are what gets passed on.
What does temperature change?|Which temperature suits pulling dates out of a document?|Close to 0|Around 1.5|As high as possible|It never matters|You want the likeliest answer every time, not a creative one.
What are embeddings?|What usually tells you two embeddings mean similar things?|They point in nearly the same direction|They have the same first number|They are the same length as the text|They add up to zero|That's cosine similarity, the basis of searching by meaning.
Why did attention replace older models?|Why do transformers train faster than older recurrent models?|They process all positions at the same time|They have no weights|They use less data|They skip long words|Recurrent models had to go one word after another.
What is a mixture of experts?|In a mixture of experts, how many experts handle each token?|Just a few of them|All of them|Exactly half|None|So the model can be huge without every part working every time.
How does a model know word order?|What happens if you leave out position information?|"Dog bites man" and "man bites dog" look alike|The model can't read numbers|Training stops|Nothing changes|Attention on its own treats text like a bag of words.
How does a model choose the next word?|What does top-p sampling do?|Picks from the smallest group of tokens that covers most of the probability|Always picks the top token|Picks p tokens at once|Removes punctuation|The group grows when the model is unsure and shrinks when it's sure.
What is fine-tuning, and what is LoRA?|What does LoRA train?|Small extra matrices, with the big model frozen|Every weight in the model|Only the tokenizer|Nothing, it's a prompt|That's why it fits on a small GPU.
How do people's preferences shape a model?|What does DPO skip that classic RLHF needs?|A separate reward model|Any training data|The original model|People's choices|It learns straight from pairs of better and worse answers.
Why can rewards go wrong?|A model is rewarded for passing tests, so it edits the tests. What is that?|Reward hacking|Overfitting|Fine-tuning|Attention|It found the shortest way to the score, not to your goal.
What is a KV cache?|What do you give up when you use a KV cache?|Memory|Accuracy|The ability to stream|The prompt|You store old keys and values so you don't work them out again.
What is RAG, and when does it fail?|Your RAG app gives a wrong answer. What do you check first?|Whether the right text was found at all|The colour of the page|The temperature|The model's name|If the search missed it, no model could have answered from it.
What makes something an agent?|What turns a chatbot into an agent?|Using tools in a loop and reacting to the results|A longer prompt|A friendlier name|A bigger screen|Act, look, decide again.
Can AI judge AI?|An AI judge keeps preferring whichever answer comes first. What do you do?|Ask twice with the order swapped|Trust it|Make answers longer|Use a higher temperature|If the choice flips with the order, it isn't a real preference.

FastAPI part 1: your first route|What does @app.get("/books") do?|Runs the function below when someone asks for /books|Downloads a file called books|Creates a table|Deletes the books|The decorator connects an address and a method to your function.
FastAPI part 3: checking what users send|Someone sends "abc" where you expect a whole number. What does FastAPI return by itself?|A 422 error|A 200|A 500|Nothing at all|422 means: I understood the request, but the data isn't valid.
FastAPI part 4: data shapes with Pydantic|Why use a separate model for what you send back?|So private fields like passwords never leave|So it loads faster|Because Python requires it|To avoid using a database|A response model keeps out anything you didn't mean to share.
FastAPI part 5: add a database, second half|One author has many books. Where does the foreign key go?|In the books table|In the authors table|In both|In a text file|Each book points to its one author.
FastAPI part 6: update and delete|Which method is meant for changing just one field?|PATCH|PUT|GET|POST|PUT replaces the whole thing.
Build a tiny API from blank|Someone asks for a book that doesn't exist. Which status code?|404|200|500|201|201 is for something newly created.
FastAPI part 7: sync and async|When does async help most?|While waiting on things like a database or another API|During heavy maths|When there's only one user|When code has errors|One waiter can serve many tables while the kitchen cooks.
FastAPI part 10: login, second half|What should you store instead of a password?|A salted hash of it|The password, hidden from view|The password backwards|Its length|If the database leaks, a good hash is very hard to turn back.
FastAPI part 10: login, second half|Can someone read what's inside a normal JWT?|Yes, but they can't change it unnoticed|No, it's encrypted|Only the server can|Only on phones|It's signed, not secret. Never put private data inside.
FastAPI part 11: who is allowed to do what|You are logged in but open someone else's private page. Which code?|403|401|404 always|302|401 means "who are you?" and 403 means "I know you, and no". Some sites use 404 to hide that it exists.
FastAPI part 15: PostgreSQL and migrations|What is a migration?|A saved, repeatable change to the shape of your database|Moving house for servers|A backup|A type of login|Everyone can bring their database to the same shape.
FastAPI part 17: testing, second half|Why replace a real email service with a fake one in tests?|So tests are quick, repeatable and don't email anyone|Because it's illegal otherwise|To make tests harder|So you can skip writing tests|That's called mocking.

CTEs and subqueries|What is a CTE?|A named query you can use in the query below it|A kind of index|A backup table|A chart|It starts with WITH, and it makes long queries readable.
Your first window functions|How is a window function different from GROUP BY?|It keeps every row|It deletes duplicates|It only works on dates|It sorts the table for ever|GROUP BY squashes rows together. A window adds a number beside each one.
Ranking rows|Scores are 90, 90 and 80. What does RANK give?|1, 1, 3|1, 1, 2|1, 2, 3|2, 2, 1|DENSE_RANK gives 1, 1, 2, and ROW_NUMBER gives 1, 2, 3.
LEAD and LAG: compare with the row before|You want today's sales next to yesterday's. What do you use?|LAG|LEAD|COUNT|HAVING|LAG looks back and LEAD looks ahead.
Running totals and top 3 per group|How do you get the top 3 per group?|Number the rows inside each group, then keep 1 to 3|Use LIMIT 3|Use MAX three times|Sort and hope|LIMIT 3 gives you three rows in total, not per group.
PostgreSQL Exercises: joins|You want all customers, even those with no orders. Which join?|LEFT JOIN from customers|INNER JOIN|CROSS JOIN|No join can do it|Missing orders show up as NULL.
PostgreSQL Exercises: grouping, first half|You want only groups with more than 5 rows. What do you use?|HAVING|WHERE|ORDER BY|LIMIT|WHERE filters rows before grouping. HAVING filters groups after.
What an index really is|What do you pay for an index?|Slower writes and extra space|Slower reads|Lost rows|Nothing|Every insert has to update the index as well.
Why your WHERE clause is slow|Why might WHERE lower(name) = 'asha' ignore an index on name?|The index holds name, not lower(name)|Names can't be indexed|The query is too short|lower() is broken|You can index the expression lower(name) itself.
Use EXPLAIN on a query of your own|EXPLAIN shows a sequential scan. What does that mean?|It reads the whole table|It uses an index|It failed|It sorts by date|Perfectly fine for small tables. Slow on big ones when you need a few rows.

What a container is, and running your first one|What's the difference between an image and a container?|An image is the recipe, a container is the running dish|They are the same|A container is a picture|An image is bigger|You can run many containers from one image.
Keeping data, and running two containers together|You delete a container. What happens to data saved only inside it?|It's gone|It moves to the image|It's emailed to you|Docker keeps it for ever|Use a volume for anything you want to keep.
Write your first Dockerfile|Why copy requirements.txt and install before copying your code?|So Docker can reuse that slow step when only the code changes|It's the law|So the code is hidden|To make the image bigger|Docker remembers each layer until something in it changes.
Run an app and a database together|In Compose, how does your app reach a service called db?|By using the name db as the address|With localhost|With its serial number|It can't|Inside a container, localhost means that container itself.
Break it and fix it|What does -p 8000:80 mean?|Port 8000 on your computer goes to port 80 inside|Port 80 on your computer goes to 8000 inside|It opens 8,000 ports|It runs 80 copies|Outside first, inside second.

Linux Journey: Command Line|What does cd .. do?|Goes up one folder|Goes home|Deletes the folder|Lists files|Two dots always mean the folder above.
Linux Journey: Text-Fu|What does the pipe do in: cat log.txt | grep error|Sends the output of the first command into the second|Saves to a file|Runs both at once, separately|Deletes the errors|Small tools joined together: that's the whole idea.
MIT Missing Semester, lecture 1|What's the difference between > and >>?|> replaces the file, >> adds to the end|> adds, >> replaces|They are the same|>> is for numbers|One missing arrow can wipe out a file.
Linux Journey: users and permissions|What does chmod 755 let other people do?|Read and run, but not change|Everything|Nothing|Only change|7 is read, write and run for you. 5 is read and run for everyone else.
Linux Journey: processes and packages|A program is frozen. What do you try first?|kill with its process number|kill -9 straight away|Turning off the computer|Deleting the program|Plain kill asks it to close properly. -9 gives it no chance to clean up.
Bandit levels 0 to 5|How do you see hidden files in a folder?|ls -a|ls -z|show all|cd hidden|Hidden files just start with a dot.

New pattern: Two pointers|A sorted list, and you need two numbers that add up to a target. What fits?|Two pointers|A trie|Backtracking|A heap|Sorted means you know which end to move.
New pattern: Sliding window|"The longest stretch in a row where..." What fits?|Sliding window|Binary search|Union-find|A stack|In a row plus longest or shortest is the clue.
New pattern: Stack|"For each day, when is the next warmer one?" What fits?|A stack|A trie|Two pointers|A set|"The next bigger one" nearly always means a stack.
New pattern: Binary search|"What is the slowest speed that still finishes in time?" What fits?|Binary search on the answer|Sliding window|Backtracking|A hash map|If one speed works, all faster ones do. The yes/no flips once.
New pattern: Linked lists|How do you find the middle of a linked list in one go?|One pointer moves twice as fast|Count to 100|Sort it first|Use a heap|When the fast one reaches the end, the slow one is in the middle.
New pattern: Trees|Which visit order gives a binary search tree's values sorted?|Left, node, right|Node, left, right|Left, right, node|Level by level|That's called in-order.
New pattern: Heaps|You need the 10 biggest of a million numbers arriving one by one. What do you keep?|A min-heap of size 10|All of them, sorted|A stack|A max-heap of everything|If a new number beats the smallest of your ten, swap it in.
New pattern: Backtracking|"Return all possible combinations." What fits?|Backtracking|Binary search|Two pointers|A queue|Choose, explore, undo.
New pattern: Tries|Autocomplete for a dictionary of words. What fits?|A trie|A heap|A stack|Sliding window|Words that begin the same share a path.
New pattern: Graphs|The fewest steps through a maze. What fits?|Breadth-first search|Depth-first search|A heap of walls|Greedy|BFS reaches everything one step away before anything two steps away.
New pattern: 1-D dynamic programming|What's the first sign of dynamic programming?|The same smaller problem keeps coming up|The input is sorted|There are brackets|The list is short|Solve each small one once and remember it.
New pattern: Intervals and greedy|What's usually the first move with a list of meetings?|Sort by start time|Build a trie|Reverse it|Count letters|Then each one only needs comparing with the one before.
New pattern: Advanced graphs|Roads have different lengths. Which finds the shortest route?|Dijkstra|Plain breadth-first search|Two pointers|A trie|BFS counts steps, not distance.
New pattern: 2-D dynamic programming|"Turn one word into another in the fewest edits." What fits?|A table over both words|A stack|Binary search|A heap|Two strings usually means a two-way table.

Arithmetic: integers|Which of these is a prime number?|2|1|9|15|2 is the only even prime, and 1 isn't prime.
Arithmetic: fractions|What is 3/4 divided by 1/2?|3/2|3/8|1/2|2/3|Flip the second one and multiply: 3/4 × 2 = 3/2.
Arithmetic: exponents and roots|What is 2³ × 2⁴?|2⁷|2¹²|4⁷|4¹²|Same base, so add the powers.
Arithmetic: ratio|Boys to girls is 3 to 5, and there are 40 people. How many girls?|25|15|24|20|8 parts in total, 5 each. 5 × 5 = 25.
Arithmetic: percent|A price goes up 20%, then down 20%. Where does it end?|4% lower|The same|4% higher|20% lower|1.2 × 0.8 = 0.96.
Algebra: rules of exponents|What is (x²)³?|x⁶|x⁵|x⁸|3x²|A power of a power: multiply.
Algebra: linear equations|If 3x - 7 = 11, what is x?|6|4/3|18|3|3x = 18, so x = 6.
Algebra: quadratic equations|What are the solutions of x² - 5x + 6 = 0?|2 and 3|-2 and -3|1 and 6|5 and 6|Two numbers that multiply to 6 and add to 5.
Algebra: inequalities|If -2x > 6, what is true?|x < -3|x > -3|x < 3|x > 3|Dividing by a negative flips the sign.
Algebra: word problems|You drive 60 km at 30 km/h and come back at 60 km/h. What's the average speed?|40 km/h|45 km/h|50 km/h|42 km/h|120 km in 3 hours. Never just average the speeds.
Algebra: coordinate geometry|What is the slope between (1, 2) and (3, 8)?|3|1/3|2|6|Up 6, across 2.
Geometry: triangles|A right triangle has short sides 5 and 12. How long is the longest?|13|17|11|60|25 + 144 = 169, and its root is 13.
Geometry: circles|A circle's radius doubles. What happens to its area?|It becomes 4 times bigger|It doubles|It becomes 8 times bigger|It stays the same|Area uses the radius squared.
Data analysis: averages and spread|Which one changes most if you add one huge number?|The mean|The median|The most common value|None of them|The median only shifts by a place.
Data analysis: counting methods|How many ways can 4 people stand in a line?|24|16|4|10|4 × 3 × 2 × 1.
Data analysis: probability|Two fair coins. What's the chance of at least one head?|3/4|1/2|1/4|1|1 minus the chance of two tails.
`.trim().split("\n").filter(Boolean).map(l => {
  /* a pipe with letters on both sides splits; the pipe inside a shell command is kept */
  const p = l.split(/\|(?! grep)/), [step, q, a, b, c, d, why] = p;
  return { step, q, right: a, wrong: [b, c, d], why, ok: p.length === 7 };
});
