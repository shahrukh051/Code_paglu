/* dsa_data.js */
(function(){
'use strict';
window.DSA_COURSE = {
  id:'dsa', label:'DSA in C', icon:'🧠', color:'#764abc',
  description:'Data Structures & Algorithms in C — arrays, linked lists, trees, graphs, sorting, DP.',
  topics:[
    {
      id:'dsa_arrays', icon:'📦', title:'Arrays & Complexity',
      meta:'Beginner · ~25 min',
      content:`
<div class="t-section"><h3>Big O Notation</h3>
<p>Big O describes how an algorithm's time or space grows with input size n.</p>
<table class="complexity-table">
  <tr><th>Notation</th><th>Name</th><th>Example</th></tr>
  <tr><td>O(1)</td><td>Constant</td><td>Array access</td></tr>
  <tr><td>O(log n)</td><td>Logarithmic</td><td>Binary search</td></tr>
  <tr><td>O(n)</td><td>Linear</td><td>Linear search</td></tr>
  <tr><td>O(n log n)</td><td>Linearithmic</td><td>Merge sort</td></tr>
  <tr><td>O(n²)</td><td>Quadratic</td><td>Bubble sort</td></tr>
  <tr><td>O(2ⁿ)</td><td>Exponential</td><td>Naive recursion</td></tr>
</table>
</div>
<div class="t-section"><h3>Arrays Operations</h3>
<pre class="code-block">// Linear search O(n)
int linearSearch(int arr[], int n, int key) {
    for (int i=0; i<n; i++)
        if (arr[i] == key) return i;
    return -1;
}

// Binary search O(log n) — array must be sorted
int binarySearch(int arr[], int n, int key) {
    int lo=0, hi=n-1;
    while (lo <= hi) {
        int mid = lo + (hi-lo)/2;
        if (arr[mid] == key) return mid;
        if (arr[mid] < key) lo = mid+1;
        else hi = mid-1;
    }
    return -1;
}

// Reverse array O(n)
void reverse(int arr[], int n) {
    int l=0, r=n-1;
    while (l < r) {
        int t=arr[l]; arr[l]=arr[r]; arr[r]=t;
        l++; r--;
    }
}</pre>
</div>`,
      questions:[
        {q:"Array access by index is:",opts:["O(n)","O(log n)","O(n²)","O(1)"],ans:3,code:"arr[i]  // constant time"},
        {q:"Binary search requires the array to be:",opts:["Random","All unique","Sorted","All positive"],ans:2,code:"// Binary search only on sorted arrays"},
        {q:"Binary search time complexity:",opts:["O(n)","O(n²)","O(1)","O(log n)"],ans:3,code:"// Halves search space each step"},
        {q:"Linear search worst case:",opts:["O(1)","O(log n)","O(n²)","O(n)"],ans:3,code:"// May check all n elements"},
        {q:"O(n²) algorithm becomes slow when:",opts:["n < 10","n = 100","n > 10,000","n = 1000"],ans:2,code:"// n=10000: 100M operations"},
        {q:"Two-pointer technique reduces time from O(n²) to:",opts:["O(n³)","O(n²)","O(log n)","O(n)"],ans:3,code:"int l=0,r=n-1;\nwhile(l<r){ l++;r--; }"},
        {q:"Prefix sum allows range sum queries in:",opts:["O(n)","O(n²)","O(log n)","O(1)"],ans:3,code:"sum[l..r] = prefix[r] - prefix[l-1]"},
        {q:"Dynamic array reallocation is amortized:",opts:["O(n) per push","O(log n)","O(n²)","O(1) amortized"],ans:3,code:"// Doubling strategy: amortized O(1)"},
        {q:"Sliding window technique is used for:",opts:["Tree traversal","Sorting","Fixed/variable-size subarray problems","Binary search"],ans:2,code:"// Max sum subarray of size k: O(n)"},
        {q:"mid = low + (high-low)/2 prevents:",opts:["Division by zero","Negative mid","Integer overflow","Out of bounds"],ans:2,code:"// (low+high) may overflow int"}
      ]
    },
    {
      id:'dsa_linked', icon:'🔗', title:'Linked Lists',
      meta:'Intermediate · ~35 min',
      content:`
<div class="t-section"><h3>Singly Linked List</h3>
<pre class="code-block">typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node* newNode(int v) {
    Node *n = malloc(sizeof(Node));
    n->data = v; n->next = NULL;
    return n;
}

void insertFront(Node **head, int v) {
    Node *n = newNode(v);
    n->next = *head;
    *head   = n;
}

void insertEnd(Node **head, int v) {
    Node *n = newNode(v);
    if (!*head) { *head = n; return; }
    Node *cur = *head;
    while (cur->next) cur = cur->next;
    cur->next = n;
}

// Detect cycle — Floyd's algorithm
int hasCycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
}

// Reverse linked list
Node* reverse(Node *head) {
    Node *prev=NULL, *curr=head, *next;
    while (curr) {
        next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}</pre>
</div>`,
      questions:[
        {q:"Singly linked list insert at head is:",opts:["O(n)","O(n²)","O(log n)","O(1)"],ans:3,code:"n->next=head; head=n;  // O(1)"},
        {q:"Floyd's cycle detection uses:",opts:["DFS","Two arrays","Hash set","Slow and fast pointers"],ans:3,code:"slow=slow->next; fast=fast->next->next;"},
        {q:"Reverse linked list time complexity:",opts:["O(n²)","O(log n)","O(1)","O(n)"],ans:3,code:"// Visit each node once"},
        {q:"Doubly linked list uses:",opts:["1 pointer","3 pointers","No pointers","2 pointers: next and prev"],ans:3,code:"struct DNode { int d; DNode *next,*prev; };"},
        {q:"Middle of linked list — efficient approach:",opts:["Count then traverse","Hash map","Two passes","Slow/fast pointer"],ans:3,code:"slow=fast=head;\nwhile(fast&&fast->next){\n  slow=slow->next;\n  fast=fast->next->next;\n}// slow=middle"},
        {q:"Linked list vs Array — linked list advantage:",opts:["Faster access","Less memory","O(1) insert/delete at head","Better cache performance"],ans:2,code:"// Insert at head: O(1) vs O(n) array"},
        {q:"Merge two sorted linked lists is:",opts:["O(n²)","O(n log n)","O(1)","O(n+m)"],ans:3,code:"// Compare heads, link smaller"},
        {q:"Delete a node given only that node (not head):",opts:["Impossible","Need head","Copy next data, point to next.next","Need prev"],ans:2,code:"node->data=node->next->data;\nnode->next=node->next->next;"},
        {q:"Sentinel/dummy head node is used to:",opts:["Increase speed","Reduce memory","Simplify edge cases in list operations","Enable cycles"],ans:2,code:"Node dummy={0,NULL};\ndummy.next=head;"},
        {q:"XOR linked list saves memory by:",opts:["Removing nodes","Storing XOR of prev and next in one pointer","Using array","Combining two lists"],ans:1,code:"// XOR list: addr = prev XOR next"}
      ]
    },
    {
      id:'dsa_trees', icon:'🌳', title:'Trees & Binary Search Trees',
      meta:'Advanced · ~45 min',
      content:`
<div class="t-section"><h3>BST Operations</h3>
<pre class="code-block">typedef struct T { int d; struct T *l,*r; } T;

T* insert(T *r, int v) {
    if (!r) { T *n=malloc(sizeof(T)); n->d=v; n->l=n->r=NULL; return n; }
    if (v < r->d) r->l = insert(r->l, v);
    else if (v > r->d) r->r = insert(r->r, v);
    return r;
}

// Height
int height(T *r) {
    if (!r) return -1;
    int lh = height(r->l), rh = height(r->r);
    return 1 + (lh > rh ? lh : rh);
}

// Level order traversal (BFS)
void levelOrder(T *root) {
    if (!root) return;
    T *q[1000]; int f=0, b=0;
    q[b++] = root;
    while (f < b) {
        T *node = q[f++];
        printf("%d ", node->d);
        if (node->l) q[b++] = node->l;
        if (node->r) q[b++] = node->r;
    }
}</pre>
</div>`,
      questions:[
        {q:"BST in-order traversal gives:",opts:["Random order","Descending","Level order","Ascending sorted order"],ans:3,code:"inorder: L→Root→R → sorted"},
        {q:"Balanced BST height is:",opts:["O(n)","O(1)","O(n²)","O(log n)"],ans:3,code:"// n nodes, balanced → height = log₂n"},
        {q:"AVL tree property:",opts:["All leaves at same level","Each node has 2 children","Balance factor |left height - right height| ≤ 1","Is always complete"],ans:2,code:"// AVL: self-balancing BST"},
        {q:"Level-order traversal uses:",opts:["Stack","DFS","Recursion only","Queue"],ans:3,code:"// BFS on tree uses queue"},
        {q:"A complete binary tree is used in:",opts:["Graphs","Hash tables","Heaps","AVL trees"],ans:2,code:"// Heap stored as complete binary tree"},
        {q:"Trie is used for:",opts:["Shortest path","Sorting numbers","Prefix-based string search","Balanced trees"],ans:2,code:"// Trie: O(L) insert/search — L=word length"},
        {q:"Red-Black tree vs AVL tree:",opts:["Same","AVL is strictly balanced, Red-Black is loosely balanced (faster insert)","Red-Black is never used","AVL is faster for search"],ans:1,code:"// Red-Black: used in Java TreeMap, C++ std::map"},
        {q:"Segment tree supports range queries in:",opts:["O(n)","O(n²)","O(1)","O(log n)"],ans:3,code:"// Query [l,r]: O(log n)"},
        {q:"Lowest Common Ancestor (LCA) of two nodes:",opts:["Is always root","Is deepest node that is ancestor of both","Does not exist in BST","Is always a leaf"],ans:1,code:"// LCA: DFS-based O(n) or sparse table O(1)"},
        {q:"Binary heap property:",opts:["Left > Right","Parent ≤ both children (min-heap)","Sorted left to right","All nodes are leaves"],ans:1,code:"// Min-heap: parent ≤ children"}
      ]
    },
    {
      id:'dsa_sorting', icon:'🔢', title:'Sorting Algorithms',
      meta:'Intermediate · ~35 min',
      content:`
<div class="t-section"><h3>Merge Sort</h3>
<pre class="code-block">void merge(int arr[], int l, int m, int r) {
    int n1=m-l+1, n2=r-m;
    int L[n1], R[n2];
    for(int i=0;i<n1;i++) L[i]=arr[l+i];
    for(int j=0;j<n2;j++) R[j]=arr[m+1+j];
    int i=0,j=0,k=l;
    while(i<n1&&j<n2) arr[k++]=(L[i]<=R[j])?L[i++]:R[j++];
    while(i<n1) arr[k++]=L[i++];
    while(j<n2) arr[k++]=R[j++];
}
void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r-l)/2;
        mergeSort(arr,l,m);
        mergeSort(arr,m+1,r);
        merge(arr,l,m,r);
    }
}</pre>
</div>
<div class="t-section"><h3>Quick Sort</h3>
<pre class="code-block">int partition(int arr[], int l, int r) {
    int pivot=arr[r], i=l-1, t;
    for(int j=l;j<r;j++) {
        if(arr[j]<=pivot) {
            i++;
            t=arr[i]; arr[i]=arr[j]; arr[j]=t;
        }
    }
    t=arr[i+1]; arr[i+1]=arr[r]; arr[r]=t;
    return i+1;
}
void quickSort(int arr[], int l, int r) {
    if (l < r) {
        int p = partition(arr,l,r);
        quickSort(arr,l,p-1);
        quickSort(arr,p+1,r);
    }
}</pre>
</div>
<div class="t-section"><h3>Complexity</h3>
<table class="complexity-table">
  <tr><th>Sort</th><th>Best</th><th>Avg</th><th>Worst</th><th>Space</th><th>Stable</th></tr>
  <tr><td>Bubble</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Yes</td></tr>
  <tr><td>Selection</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>No</td></tr>
  <tr><td>Insertion</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Yes</td></tr>
  <tr><td>Merge</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>Yes</td></tr>
  <tr><td>Quick</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>No</td></tr>
  <tr><td>Heap</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>No</td></tr>
</table>
</div>`,
      questions:[
        {q:"Merge sort time complexity:",opts:["O(n²)","O(n)","O(1)","O(n log n)"],ans:3,code:"// Always O(n log n)"},
        {q:"Quick sort worst case (sorted array, first pivot):",opts:["O(n log n)","O(log n)","O(n)","O(n²)"],ans:3,code:"// Bad pivot → O(n²)"},
        {q:"Which sort is stable?",opts:["Quick sort","Heap sort","Selection sort","Merge sort"],ans:3,code:"// Stable: equal elements keep order"},
        {q:"Counting sort works for:",opts:["Any data","Only strings","Floats only","Integer data in known range"],ans:3,code:"// Counting sort: O(n+k)"},
        {q:"Heap sort uses:",opts:["AVL tree","Linked list","Recursive merge","Max-heap"],ans:3,code:"// Build heap O(n), extract n times O(n log n)"},
        {q:"Tim sort (Python/Java default) combines:",opts:["Quick + Heap","Merge + Counting","Insertion + Merge","Bubble + Quick"],ans:2,code:"// Insertion sort small runs + merge"},
        {q:"Radix sort complexity O(d*(n+k)) — d is:",opts:["Number of elements","Array size","Number of digits","Base"],ans:2,code:"// d = digits in max number"},
        {q:"Best sort for nearly-sorted array:",opts:["Quick sort","Heap sort","Merge sort","Insertion sort"],ans:3,code:"// Insertion sort: O(n) for nearly sorted"},
        {q:"Shell sort improves on:",opts:["Merge sort","Heap sort","Quick sort","Insertion sort"],ans:3,code:"// Shell sort: gaps reduce to 1 (insertion)"},
        {q:"Partition in quick sort places pivot:",opts:["At start","At end","At middle","In its final sorted position"],ans:3,code:"// Elements left < pivot < elements right"}
      ]
    },
    {
      id:'dsa_graphs', icon:'🕸️', title:'Graphs & Dynamic Programming',
      meta:'Advanced · ~50 min',
      content:`
<div class="t-section"><h3>Graph Traversals</h3>
<pre class="code-block">#define V 6
int adj[V][V];  // adjacency matrix

// BFS — shortest path in unweighted graph
void BFS(int start) {
    int visited[V]={0}, q[V], f=0, b=0;
    visited[start]=1; q[b++]=start;
    while(f<b) {
        int v=q[f++];
        printf("%d ", v);
        for(int i=0;i<V;i++)
            if(adj[v][i]&&!visited[i]) {
                visited[i]=1; q[b++]=i;
            }
    }
}

// DFS — depth exploration
void DFS(int v, int visited[]) {
    visited[v]=1; printf("%d ",v);
    for(int i=0;i<V;i++)
        if(adj[v][i]&&!visited[i])
            DFS(i, visited);
}</pre>
</div>
<div class="t-section"><h3>Dynamic Programming — Key Patterns</h3>
<pre class="code-block">// 1. Fibonacci — memoization
int memo[1000]={0};
int fib(int n) {
    if(n<=1) return n;
    if(memo[n]) return memo[n];
    return memo[n]=fib(n-1)+fib(n-2);
}

// 2. Longest Common Subsequence
int LCS(char *X, char *Y, int m, int n) {
    int dp[m+1][n+1];
    for(int i=0;i<=m;i++) for(int j=0;j<=n;j++) {
        if(!i||!j) dp[i][j]=0;
        else if(X[i-1]==Y[j-1]) dp[i][j]=1+dp[i-1][j-1];
        else dp[i][j]=dp[i-1][j]>dp[i][j-1]?dp[i-1][j]:dp[i][j-1];
    }
    return dp[m][n];
}

// 3. 0/1 Knapsack
int knapsack(int W,int wt[],int val[],int n) {
    int dp[n+1][W+1];
    for(int i=0;i<=n;i++) for(int w=0;w<=W;w++) {
        if(!i||!w) dp[i][w]=0;
        else if(wt[i-1]<=w)
            dp[i][w]=val[i-1]+dp[i-1][w-wt[i-1]]>dp[i-1][w]
                     ?val[i-1]+dp[i-1][w-wt[i-1]]:dp[i-1][w];
        else dp[i][w]=dp[i-1][w];
    }
    return dp[n][W];
}</pre>
</div>`,
      questions:[
        {q:"BFS uses which data structure?",opts:["Stack","Heap","Tree","Queue"],ans:3,code:"// FIFO — process level by level"},
        {q:"DFS uses which data structure?",opts:["Queue","Heap","Array","Stack"],ans:3,code:"// Recursive DFS uses call stack"},
        {q:"Dijkstra's algorithm finds:",opts:["MST","Topological sort","Cycle","Shortest path in weighted graph"],ans:1,code:"// Uses priority queue (min-heap)"},
        {q:"DP requires two properties:",opts:["Greedy + sorting","Divide + conquer only","Recursion + iteration","Optimal substructure + overlapping subproblems"],ans:3,code:"// DP: store solutions to subproblems"},
        {q:"LCS(\"ABCBDAB\",\"BDCAB\") length is:",opts:["3","4","5","6"],ans:1,code:"// LCS = BCAB or BDAB → length 4"},
        {q:"0/1 Knapsack complexity:",opts:["O(n)","O(nW)","O(2ⁿ)","O(n²)"],ans:1,code:"// dp[n+1][W+1] table"},
        {q:"Topological sort applies to:",opts:["Undirected graphs","Cyclic graphs","All graphs","DAG (Directed Acyclic Graphs)"],ans:3,code:"// No cycles allowed"},
        {q:"Floyd-Warshall algorithm finds:",opts:["MST","Single-source shortest path","All-pairs shortest paths","Topological order"],ans:2,code:"// O(V³) — all pairs"},
        {q:"Minimum Spanning Tree (MST) algorithms:",opts:["DFS and BFS","Bellman-Ford and Dijkstra","Kruskal's and Prim's","Quick sort and Merge sort"],ans:2,code:"// Kruskal: sort edges; Prim: grow from vertex"},
        {q:"Bellman-Ford vs Dijkstra:",opts:["Same","Bellman-Ford handles negative weights","Dijkstra handles negatives","Bellman-Ford only for DAG"],ans:1,code:"// Bellman-Ford: O(VE), handles negatives"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.DSA_COURSE);
})();
