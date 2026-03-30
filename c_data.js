/* c_data.js */
(function(){
'use strict';
window.C_COURSE = {
  id:'c', label:'C Programming', icon:'⚙️', color:'#5c9bd6',
  description:'Master C from basics to advanced — pointers, memory management, data structures.',
  topics:[
    {
      id:'c_intro', icon:'🔰', title:'Introduction to C',
      meta:'Beginner · ~20 min',
      content:`
<div class="t-section"><h3>What is C?</h3>
<p>C is a general-purpose, procedural language created by <strong>Dennis Ritchie</strong> at Bell Labs in 1972. It is the foundation of modern computing — Linux, Windows, macOS, Python, and Ruby are all written in C.</p>
<div class="info-box">💡 C gives you direct control over memory — this is why it's used in operating systems, embedded systems, and performance-critical software.</div>
</div>
<div class="t-section"><h3>Basic Structure</h3>
<pre class="code-block">#include &lt;stdio.h&gt;     // Standard I/O library

int main() {
    printf("Hello, World!\n");   // \n = newline
    return 0;                    // 0 = success
}</pre>
</div>
<div class="t-section"><h3>Data Types</h3>
<pre class="code-block">int    age    = 25;       // 4 bytes, -2B to 2B
float  gpa    = 3.85f;    // 4 bytes, 6-7 decimal digits
double pi     = 3.14159;  // 8 bytes, 15-16 decimal digits
char   grade  = 'A';      // 1 byte
long   big    = 123456789L;
short  small  = 100;
unsigned int u = 4294967295U;  // no negatives

printf("Size of int: %zu bytes\n", sizeof(int));</pre>
</div>
<div class="t-section"><h3>Input / Output</h3>
<pre class="code-block">#include &lt;stdio.h&gt;
int main() {
    int   age;
    float gpa;
    char  name[50];

    printf("Enter name: ");
    scanf("%s", name);
    printf("Enter age and GPA: ");
    scanf("%d %f", &age, &gpa);

    printf("Name: %s, Age: %d, GPA: %.2f\n", name, age, gpa);
    return 0;
}</pre>
<table class="complexity-table">
  <tr><th>Specifier</th><th>Type</th><th>Example</th></tr>
  <tr><td>%d</td><td>int</td><td>printf("%d",42)</td></tr>
  <tr><td>%f</td><td>float</td><td>printf("%.2f",3.14)</td></tr>
  <tr><td>%lf</td><td>double</td><td>scanf("%lf",&x)</td></tr>
  <tr><td>%c</td><td>char</td><td>printf("%c",'A')</td></tr>
  <tr><td>%s</td><td>string</td><td>printf("%s",name)</td></tr>
  <tr><td>%p</td><td>pointer</td><td>printf("%p",ptr)</td></tr>
  <tr><td>%zu</td><td>size_t</td><td>printf("%zu",sizeof(int))</td></tr>
</table>
</div>`,
      questions:[
        {q:"Who created C?",opts:["Linus Torvalds","Bjarne Stroustrup","Dennis Ritchie","James Gosling"],ans:2,code:"// C by Dennis Ritchie, Bell Labs 1972"},
        {q:"Which header is needed for printf?",opts:["<stdlib.h>","<math.h>","<string.h>","<stdio.h>"],ans:3,code:"#include <stdio.h>"},
        {q:"Entry point of a C program?",opts:["start()","init()","main()","begin()"],ans:2,code:"int main() { return 0; }"},
        {q:"'return 0' in main() means:",opts:["Exit with error","Loop once","Skip output","Program ran successfully"],ans:3,code:"return 0; // success"},
        {q:"Size of int on 32-bit system?",opts:["1 byte","2 bytes","4 bytes","8 bytes"],ans:2,code:"sizeof(int)  // 4"},
        {q:"Format specifier for printing int?",opts:["%f","%s","%c","%d"],ans:3,code:"printf(\"%d\", 42);"},
        {q:"& operator before variable does:",opts:["Multiply","Bitwise AND only","Value at address","Gets address of variable"],ans:3,code:"scanf(\"%d\", &num);"},
        {q:"Which declares a character variable?",opts:["string","letter","byte","char"],ans:3,code:"char c = 'A';"},
        {q:"scanf() is used to:",opts:["Print output","Read input","Scan files","Sort arrays"],ans:1,code:"scanf(\"%d\", &n);"},
        {q:"What terminates every C statement?",opts:[".","newline",":",";"],ans:3,code:"int x = 5;"},
        {q:"sizeof(double) returns:",opts:["4","2","8","16"],ans:2,code:"sizeof(double)  // 8"},
        {q:"%f prints how many decimal places by default?",opts:["2","4","6","8"],ans:2,code:"printf(\"%f\",3.14)  // 3.140000"},
        {q:"Which is NOT a valid C data type?",opts:["int","float","boolean","double"],ans:2,hint:"bool needs <stdbool.h> in C89",code:"// bool requires #include <stdbool.h>"},
        {q:"Output of printf(\"%c\", 65)?",opts:["65","a","A","error"],ans:2,hint:"ASCII 65 = A",code:"printf(\"%c\", 65);  // A"},
        {q:"// in C is a:",opts:["Statement","String","Single-line comment","Block comment"],ans:2,code:"// This is a comment"}
      ]
    },
    {
      id:'c_control', icon:'🔀', title:'Control Flow in C',
      meta:'Beginner · ~20 min',
      content:`
<div class="t-section"><h3>If / Else if / Else</h3>
<pre class="code-block">int score = 85;
if (score >= 90) {
    printf("A\n");
} else if (score >= 75) {
    printf("B\n");
} else if (score >= 60) {
    printf("C\n");
} else {
    printf("Fail\n");
}
// Ternary
const char *label = (score >= 60) ? "Pass" : "Fail";</pre>
</div>
<div class="t-section"><h3>Switch Statement</h3>
<pre class="code-block">int day = 3;
switch(day) {
    case 1: printf("Monday\n");    break;
    case 2: printf("Tuesday\n");   break;
    case 3: printf("Wednesday\n"); break;
    default: printf("Other\n");
}</pre>
</div>
<div class="t-section"><h3>Loops</h3>
<pre class="code-block">// for loop
for (int i = 0; i < 5; i++) printf("%d ", i);

// while loop
int n = 10;
while (n > 0) { printf("%d ", n); n -= 2; }

// do-while (runs at least once)
int x;
do {
    printf("Enter positive: ");
    scanf("%d", &x);
} while (x <= 0);

// break and continue
for (int i=0; i<10; i++) {
    if (i == 3) continue;   // skip 3
    if (i == 7) break;      // stop at 7
    printf("%d ", i);
}</pre>
</div>`,
      questions:[
        {q:"C uses ___ to mark code blocks.",opts:["Indentation","begin/end","()","{ }"],ans:3,code:"if (x) {\n    // block\n}"},
        {q:"Ternary operator syntax in C:",opts:["x if c else y","c ? x : y","c then x else y","if c: x"],ans:1,code:"int max = a>b ? a : b;"},
        {q:"switch statement requires ___ at end of each case.",opts:["return","continue","break","stop"],ans:2,code:"case 1: ...; break;"},
        {q:"do-while loop runs at least:",opts:["Never","0 times","1 time","2 times"],ans:2,code:"do { ... } while(cond);"},
        {q:"for(int i=0;i<5;i++) runs ___ times.",opts:["4","5","6","Infinite"],ans:1,code:"for(int i=0;i<5;i++) // 5 times"},
        {q:"continue in a loop does:",opts:["Exits loop","Pauses","Skips rest of current iteration","Restarts program"],ans:2,code:"if(i==3) continue;"},
        {q:"default in switch is:",opts:["Required","Runs when no case matches","Runs first","Replaces else"],ans:1,code:"switch(x){ ... default: }"},
        {q:"Output of: int x=5; printf(\"%d\",x++); ?",opts:["6","5","Error","4"],ans:1,hint:"Post-increment: use then increment.",code:"x++  // print then increment"},
        {q:"What is an infinite loop?",opts:["for(int i=0;i<5;i++)","while(1){}","do{}while(0)","for(;;) break;"],ans:1,code:"while(1) { // runs forever }"},
        {q:"Which operator checks equality in C?",opts:["=","===","!=","=="],ans:3,code:"if (a == b) // equality check"}
      ]
    },
    {
      id:'c_arrays', icon:'📦', title:'Arrays & Strings',
      meta:'Beginner · ~25 min',
      content:`
<div class="t-section"><h3>Arrays</h3>
<pre class="code-block">int scores[5] = {85, 90, 78, 92, 88};
// Index:         0   1   2   3   4

int n = sizeof(scores) / sizeof(scores[0]); // length = 5

for (int i = 0; i < n; i++)
    printf("scores[%d] = %d\n", i, scores[i]);

// 2D Array
int matrix[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
printf("%d\n", matrix[1][2]);  // 6</pre>
</div>
<div class="t-section"><h3>Strings in C</h3>
<pre class="code-block">#include &lt;string.h&gt;

char name[] = "Alice";    // ['A','l','i','c','e','\0']
char buf[50];

strlen(name)              // 5 (not counting \0)
strcpy(buf, name)         // copy name into buf
strcat(buf, " Smith")     // append " Smith" to buf
strcmp("abc","abc")       // 0 = equal, <0 or >0 otherwise
sprintf(buf,"Age: %d",25) // formatted string into buf
sscanf("25 3.14","%d %f",&i,&f) // parse from string

// Read line with spaces
fgets(buf, sizeof(buf), stdin);</pre>
</div>`,
      questions:[
        {q:"First element index in C array?",opts:["1","-1","depends","0"],ans:3,code:"arr[0]  // first element"},
        {q:"Length formula for array:",opts:["sizeof(arr)","len(arr)","arr.size","sizeof(arr)/sizeof(arr[0])"],ans:3,code:"int n = sizeof(arr)/sizeof(arr[0]);"},
        {q:"C strings end with:",opts:["'\\n'","EOF","'.'","'\\0'"],ans:3,code:"char s[]=\"hi\"; // ['h','i','\\0']"},
        {q:"strlen(\"hello\") returns:",opts:["6","4","5","error"],ans:2,code:"strlen(\"hello\")  // 5"},
        {q:"strcpy(dst,src) does:",opts:["Compares","Concatenates","Copies src into dst","Counts chars"],ans:2,code:"strcpy(dst, src);"},
        {q:"strcmp(\"abc\",\"abc\") returns:",opts:["1","-1","true","0"],ans:3,code:"strcmp equal strings → 0"},
        {q:"matrix[1][2] in a 3x3 matrix accesses:",opts:["Row 1 Col 2","Row 2 Col 1","Row 2 Col 3","Row 0 Col 2"],ans:0,code:"// Row 1 (2nd), Col 2 (3rd)"},
        {q:"Out-of-bounds array access in C causes:",opts:["Compile error","Returns -1","Warning only","Undefined behavior"],ans:3,code:"// arr[10] when size=5 → UB!"},
        {q:"fgets vs scanf %s — fgets is preferred because:",opts:["Faster","Reads floats","Reads strings with spaces safely","Smaller code"],ans:2,code:"fgets(buf, sizeof(buf), stdin);"},
        {q:"strcat(s1, s2) does:",opts:["Compares s1 s2","Reverses s1","Appends s2 to s1","Copies s2 to s1"],ans:2,code:"strcat(s1, s2);  // s1 += s2"}
      ]
    },
    {
      id:'c_pointers', icon:'🎯', title:'Pointers & Memory',
      meta:'Intermediate · ~35 min',
      content:`
<div class="t-section"><h3>Pointers Basics</h3>
<pre class="code-block">int x   = 10;
int *ptr = &x;       // ptr stores address of x

printf("%d\n",  x);    // 10 — value of x
printf("%p\n",  ptr);  // 0x... — address stored in ptr
printf("%d\n", *ptr);  // 10 — dereference: value at address

*ptr = 99;           // modify x through pointer
printf("%d\n",  x);   // 99</pre>
</div>
<div class="t-section"><h3>Pointer Arithmetic</h3>
<pre class="code-block">int arr[] = {10, 20, 30, 40, 50};
int *p    = arr;     // p points to arr[0]

printf("%d\n", *p);       // 10
printf("%d\n", *(p+1));   // 20
printf("%d\n", *(p+2));   // 30

p++;                      // move to arr[1]
printf("%d\n", *p);       // 20</pre>
</div>
<div class="t-section"><h3>Dynamic Memory</h3>
<pre class="code-block">#include &lt;stdlib.h&gt;

// Allocate array of 5 ints on the heap
int *arr = malloc(5 * sizeof(int));
if (!arr) { printf("Out of memory!\n"); return 1; }

for (int i=0; i<5; i++) arr[i] = i * 10;

// Resize
arr = realloc(arr, 10 * sizeof(int));

// MUST free when done
free(arr);
arr = NULL;    // avoid dangling pointer

// calloc: allocates AND zeros memory
int *buf = calloc(100, sizeof(int));</pre>
</div>
<div class="t-section"><h3>Pointers to Functions</h3>
<pre class="code-block">int add(int a, int b) { return a+b; }
int sub(int a, int b) { return a-b; }

int (*op)(int,int);   // pointer to function

op = add;
printf("%d\n", op(3,4));  // 7

op = sub;
printf("%d\n", op(10,3)); // 7</pre>
</div>`,
      questions:[
        {q:"* operator with pointer does:",opts:["Multiply","Declare pointer","Get address","Dereference — value at address"],ans:3,code:"int *p=&x; *p  // value"},
        {q:"& operator gives:",opts:["Value of variable","Type of variable","Address of variable","Size of variable"],ans:2,code:"&x  // address of x"},
        {q:"NULL pointer points to:",opts:["Address 0x0","Last memory","Stack top","Nothing valid"],ans:3,code:"int *p = NULL;"},
        {q:"malloc() allocates memory on:",opts:["Stack","CPU cache","Registers","Heap"],ans:3,code:"int *p = malloc(sizeof(int));"},
        {q:"After free(ptr), you should:",opts:["Use ptr normally","Delete ptr","Set ptr = NULL","Call realloc"],ans:3,code:"free(ptr); ptr = NULL;"},
        {q:"int *p = arr means:",opts:["p is arr's copy","p stores arr's value","p points to arr[0]","p is size of arr"],ans:2,code:"p = arr  // p → arr[0]"},
        {q:"p++ for int *p moves p by:",opts:["1 byte","2 bytes","4 bytes (sizeof int)","8 bytes"],ans:2,code:"p++  // advances 4 bytes"},
        {q:"Segmentation fault usually caused by:",opts:["Slow code","Wrong format specifier","Dereferencing invalid/NULL pointer","Missing semicolon"],ans:2,code:"int *p=NULL; *p=5;  // segfault!"},
        {q:"calloc vs malloc — calloc:",opts:["Is faster","Doesn't zero memory","Zeroes allocated memory","Allocates on stack"],ans:2,code:"int *p = calloc(5, sizeof(int));"},
        {q:"Double pointer int **pp stores:",opts:["Two ints","Pointer to a pointer to int","Array of pointers","Invalid"],ans:1,code:"int x=5,*p=&x,**pp=&p;"}
      ]
    },
    {
      id:'c_functions', icon:'⚙️', title:'Functions & Scope',
      meta:'Intermediate · ~20 min',
      content:`
<div class="t-section"><h3>Functions</h3>
<pre class="code-block">// Declaration (prototype)
int factorial(int n);
void swap(int *a, int *b);

// Definition
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n-1);   // recursion
}

void swap(int *a, int *b) {      // pass by pointer
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x=5, y=10;
    swap(&x, &y);
    printf("x=%d y=%d\n", x, y);  // x=10 y=5
    return 0;
}</pre>
</div>
<div class="t-section"><h3>Scope & Storage Classes</h3>
<pre class="code-block">int global = 100;    // accessible everywhere

void demo() {
    int local  = 10;       // only in this function
    static int count = 0;  // persists between calls!
    count++;
    printf("Called %d times\n", count);
}

// extern — use variable from another file
// register — hint to store in CPU register (C legacy)</pre>
</div>`,
      questions:[
        {q:"Function prototype purpose:",opts:["Runs function","Defines function body","Declares function signature before use","Imports function"],ans:2,code:"int add(int a, int b);  // prototype"},
        {q:"Pass by value in C means:",opts:["Original is modified","Copy is made — original unchanged","Pointer is passed","Reference is passed"],ans:1,code:"void f(int x) { x=99; }  // original unchanged"},
        {q:"Pass by pointer allows:",opts:["Only reading","Modifying original variable","Faster code always","String passing only"],ans:1,code:"void f(int *x) { *x=99; }"},
        {q:"static local variable:",opts:["Resets each call","Is global","Persists value between function calls","Is always 0"],ans:2,code:"static int count=0; count++;"},
        {q:"Recursion requires:",opts:["Dynamic memory","Pointer","A base case to stop","Global variable"],ans:2,code:"if(n<=1) return 1;  // base case"},
        {q:"void return type means:",opts:["Returns 0","Returns NULL","Returns nothing","Returns any type"],ans:2,code:"void print_hello() { printf(\"Hi\"); }"},
        {q:"Which is correct prototype?",opts:["add(int,int);","function int add(int,int);","int add(int a, int b);","def add(int a, int b):"],ans:2,code:"int add(int a, int b);"},
        {q:"A global variable is accessible:",opts:["Only in main","Only in functions","In one file","Throughout the program"],ans:3,code:"int g = 10;  // global"},
        {q:"Inline functions (hint) are used for:",opts:["Recursion","Reducing function call overhead for small functions","Dynamic allocation","Error handling"],ans:1,code:"inline int square(int x) { return x*x; }"},
        {q:"What is a variadic function?",opts:["Returns variable types","Has no return type","Accepts variable number of arguments","Only in C++"],ans:2,code:"printf(\"%d %s\", 5, \"hi\");  // variadic"}
      ]
    },
    {
      id:'c_structs', icon:'🏗️', title:'Structs, Unions & Enums',
      meta:'Intermediate · ~25 min',
      content:`
<div class="t-section"><h3>Structures</h3>
<pre class="code-block">typedef struct {
    char  name[50];
    int   age;
    float gpa;
} Student;

Student s1 = {"Alice", 20, 3.85};
Student s2;
s2.age = 22;
strcpy(s2.name, "Bob");

// Struct pointer
Student *ptr = &s1;
printf("%s is %d\n", ptr->name, ptr->age);  // -> for pointer

// Nested struct
typedef struct {
    int x, y;
} Point;

typedef struct {
    Point center;
    float radius;
} Circle;</pre>
</div>
<div class="t-section"><h3>Linked List with Structs</h3>
<pre class="code-block">typedef struct Node {
    int          data;
    struct Node *next;
} Node;

Node* newNode(int val) {
    Node *n = malloc(sizeof(Node));
    n->data  = val;
    n->next  = NULL;
    return n;
}

void printList(Node *head) {
    while (head) {
        printf("%d → ", head->data);
        head = head->next;
    }
    printf("NULL\n");
}</pre>
</div>
<div class="t-section"><h3>Enums</h3>
<pre class="code-block">typedef enum {
    MON=1, TUE, WED, THU, FRI, SAT, SUN
} Weekday;

Weekday today = WED;
if (today == WED) printf("Midweek!\n");

typedef enum { RED, GREEN, BLUE } Color;</pre>
</div>`,
      questions:[
        {q:"typedef struct creates:",opts:["A function","A new type alias","A pointer","A global variable"],ans:1,code:"typedef struct { int x; } Point;"},
        {q:"Accessing struct member via pointer uses:",opts:[".",":","->","*"],ans:2,code:"ptr->name  // same as (*ptr).name"},
        {q:"Accessing struct member via variable uses:",opts:["->",":","*","."],ans:3,code:"student.age = 20;"},
        {q:"sizeof(struct) may be larger due to:",opts:["Overhead","Memory alignment/padding","Pointer size","Header files"],ans:1,code:"sizeof(struct) >= sum of members"},
        {q:"Linked list node needs:",opts:["Array","A pointer to next node","Double pointer","Stack frame"],ans:1,code:"struct Node { int d; struct Node *next; };"},
        {q:"Enum assigns:",opts:["String values","Function pointers","Integer values to named constants","Float values"],ans:2,code:"enum { MON=1, TUE, WED }"},
        {q:"Union differs from struct because:",opts:["Union has no members","All members share same memory","Union is faster always","Union can't use typedef"],ans:1,code:"union { int i; float f; }  // shares memory"},
        {q:"Which operator gets next node in linked list?",opts:["curr.next","curr(next)","curr[next]","curr->next"],ans:3,code:"curr = curr->next;"},
        {q:"malloc for struct should use:",opts:["malloc(int)","malloc(struct)","malloc(sizeof(MyStruct))","malloc(1)"],ans:2,code:"malloc(sizeof(Student))"},
        {q:"Circular linked list last node points to:",opts:["NULL","Itself","Head","Tail"],ans:2,code:"last->next = head;"}
      ]
    },
    {
      id:'c_files', icon:'📁', title:'File I/O in C',
      meta:'Intermediate · ~20 min',
      content:`
<div class="t-section"><h3>Reading and Writing Files</h3>
<pre class="code-block">#include &lt;stdio.h&gt;

int main() {
    FILE *fp;

    // Write
    fp = fopen("data.txt", "w");
    if (!fp) { perror("Error"); return 1; }
    fprintf(fp, "Name: Alice\nAge: 25\n");
    fclose(fp);

    // Read
    char line[100];
    fp = fopen("data.txt", "r");
    while (fgets(line, sizeof(line), fp)) {
        printf("%s", line);
    }
    fclose(fp);

    return 0;
}</pre>
</div>
<div class="t-section"><h3>Binary Files</h3>
<pre class="code-block">typedef struct { char name[50]; int age; } Person;

// Write binary
Person p = {"Alice", 25};
FILE *fp = fopen("persons.bin", "wb");
fwrite(&p, sizeof(Person), 1, fp);
fclose(fp);

// Read binary
Person p2;
fp = fopen("persons.bin", "rb");
fread(&p2, sizeof(Person), 1, fp);
printf("%s, %d\n", p2.name, p2.age);
fclose(fp);</pre>
</div>`,
      questions:[
        {q:"fopen() returns:",opts:["int","char*","FILE*","void"],ans:2,code:"FILE *fp = fopen(\"f.txt\",\"r\");"},
        {q:"Mode \"w\" in fopen:",opts:["Append","Read only","Creates/overwrites file","Opens for reading and writing"],ans:2,code:"fopen(\"f.txt\",\"w\")  // write"},
        {q:"fclose() should be called because:",opts:["Required syntax","Flushes and releases file resources","Deletes file","Resets file pointer"],ans:1,code:"fclose(fp);"},
        {q:"fgets(buf, n, fp) reads:",opts:["n bytes always","One character","Up to n-1 chars or one line","Entire file"],ans:2,code:"fgets(line, 100, fp);"},
        {q:"fprintf vs printf — difference:",opts:["fprintf is faster","fprintf prints to file, printf to stdout","fprintf is for floats","No difference"],ans:1,code:"fprintf(fp, \"%d\", x);"},
        {q:"Mode \"ab\" means:",opts:["Append binary","All bytes","Array binary","Async binary"],ans:0,code:"fopen(\"f.bin\",\"ab\")"},
        {q:"feof(fp) returns true when:",opts:["File is full","File error occurs","End of file reached","File is empty"],ans:2,code:"while(!feof(fp)) { ... }"},
        {q:"perror() is used for:",opts:["Printing formatted output","Reading error","Printing system error message","Closing file"],ans:2,code:"if(!fp) perror(\"Error\");"},
        {q:"fwrite writes:",opts:["Text only","Formatted text","Raw binary data","Only strings"],ans:2,code:"fwrite(&data, sizeof(data), 1, fp);"},
        {q:"rewind(fp) does:",opts:["Closes file","Deletes file","Moves pointer to beginning of file","Reads backwards"],ans:2,code:"rewind(fp);  // reset to start"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.C_COURSE);
})();
