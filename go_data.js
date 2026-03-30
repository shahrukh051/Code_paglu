/* go_data.js */
(function(){
'use strict';
window.GO_COURSE = {
  id:'go', label:'Go', icon:'🐹', color:'#00acd7',
  description:'Go — simple, fast, concurrent. Build APIs, CLI tools, and cloud services.',
  topics:[
    {
      id:'go_intro', icon:'🐹', title:'Go Fundamentals',
      meta:'Beginner · ~20 min',
      content:`
<div class="t-section"><h3>What is Go?</h3>
<p>Go (Golang) was designed at Google by Robert Griesemer, Rob Pike, and Ken Thompson, released in 2009. It combines Python's simplicity with C's performance and built-in concurrency support.</p>
<div class="info-box">💡 Go powers Docker, Kubernetes, Terraform, Prometheus — the entire cloud-native ecosystem.</div>
</div>
<div class="t-section"><h3>Basics</h3>
<pre class="code-block">package main

import (
    "fmt"
    "math"
    "strings"
)

func main() {
    // Variables
    name := "Paglu"           // short declaration
    var age int = 21          // explicit type
    const PI = 3.14159

    fmt.Printf("Hello %s, age %d\n", name, age)

    // Multiple return values
    result, err := divide(10.0, 3.0)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("%.4f\n", result)
    }

    fmt.Println(math.Sqrt(16))       // 4
    fmt.Println(strings.ToUpper("go")) // GO
}

func divide(a, b float64) (float64, error) {
    if b == 0 { return 0, fmt.Errorf("division by zero") }
    return a / b, nil
}</pre>
</div>
<div class="t-section"><h3>Slices, Maps, Structs</h3>
<pre class="code-block">// Slice (dynamic array)
nums := []int{1, 2, 3, 4, 5}
nums  = append(nums, 6)
sub  := nums[1:4]   // [2,3,4]

// Map
freq := map[string]int{"apple": 2, "banana": 3}
freq["cherry"] = 1
delete(freq, "apple")
if v, ok := freq["banana"]; ok { fmt.Println(v) }

// Struct
type Person struct { Name string; Age int }
p := Person{"Alice", 25}
fmt.Printf("%+v\n", p)   // {Name:Alice Age:25}</pre>
</div>`,
      questions:[
        {q:"Go was created at:",opts:["Apple","Microsoft","Amazon","Google"],ans:3,code:"// Go — Google, 2009"},
        {q:"Short variable declaration in Go:",opts:["var x = 5","x := 5","int x = 5","let x = 5"],ans:1,code:"x := 5  // inferred type"},
        {q:"Go functions can return:",opts:["Only one value","No values","Multiple values","Only primitives"],ans:2,code:"func f() (int, error) { }"},
        {q:"nil in Go means:",opts:["Zero","Empty string","Uninitialized pointer/map/slice/channel/func","False"],ans:2,code:"var p *int = nil"},
        {q:"Slice vs Array in Go:",opts:["Same","Slice is dynamic (variable length)","Array is dynamic","Slice is fixed"],ans:1,code:"nums := []int{1,2,3}  // slice"},
        {q:"Map access with ok pattern:",opts:["v = m[k]","v,ok := m[k]","m.get(k)","m[k,ok]"],ans:1,code:"v, ok := freq[\"key\"]"},
        {q:"Package 'main' is required for:",opts:["Libraries","Tests","Executable programs","Imports"],ans:2,code:"package main  // required for binaries"},
        {q:"Go error handling uses:",opts:["try/catch","exceptions","Multiple return (value, error)","panic only"],ans:2,code:"result, err := someFunc()"},
        {q:"append(slice, x) returns:",opts:["Modifies in place","New/extended slice","Only if cap exceeded","Error if full"],ans:1,code:"nums = append(nums, 6)"},
        {q:"fmt.Println vs fmt.Printf:",opts:["Same","Println adds newline only; Printf is formatted","Printf is faster","Println is deprecated"],ans:1,code:"fmt.Printf(\"%d\", x);"}
      ]
    },
    {
      id:'go_concurrency', icon:'⚡', title:'Goroutines & Channels',
      meta:'Advanced · ~30 min',
      content:`
<div class="t-section"><h3>Goroutines</h3>
<pre class="code-block">package main
import (
    "fmt"
    "sync"
    "time"
)

func worker(id int, wg *sync.WaitGroup) {
    defer wg.Done()   // signal done when function returns
    time.Sleep(100 * time.Millisecond)
    fmt.Printf("Worker %d done\n", id)
}

func main() {
    var wg sync.WaitGroup
    for i := 1; i <= 5; i++ {
        wg.Add(1)
        go worker(i, &wg)   // launch goroutine
    }
    wg.Wait()               // wait for all
    fmt.Println("All done!")
}</pre>
</div>
<div class="t-section"><h3>Channels</h3>
<pre class="code-block">// Channels are typed pipes between goroutines
ch := make(chan int)
done := make(chan struct{})

go func() {
    for i := 0; i < 5; i++ {
        ch &lt;- i    // send
    }
    close(ch)
}()

for v := range ch {    // receive until closed
    fmt.Println(v)
}

// Select — multiplexing channels
select {
case msg := &lt;-ch1:
    fmt.Println("ch1:", msg)
case msg := &lt;-ch2:
    fmt.Println("ch2:", msg)
case &lt;-time.After(time.Second):
    fmt.Println("timeout")
}</pre>
</div>`,
      questions:[
        {q:"'go func()' launches a:",opts:["New thread","Coroutine","Goroutine (lightweight thread)","Async function"],ans:2,code:"go worker(id, &wg)"},
        {q:"Channel is created with:",opts:["chan(int)","new(chan int)","make(chan int)","channel<int>"],ans:2,code:"ch := make(chan int)"},
        {q:"sync.WaitGroup is used to:",opts:["Synchronize channels","Wait for goroutines to finish","Lock mutex","Send signals"],ans:1,code:"wg.Add(1); wg.Done(); wg.Wait()"},
        {q:"defer runs:",opts:["Immediately","At loop start","At end of function","After 1 second"],ans:2,code:"defer wg.Done()  // runs when func returns"},
        {q:"Buffered channel make(chan int, 5) means:",opts:["5 goroutines","Holds up to 5 values without blocking","Sends 5 times","Timeout 5s"],ans:1,code:"ch := make(chan int, 5)"},
        {q:"close(ch) signals:",opts:["Delete channel","Stop program","No more sends — receivers get zero values","Error"],ans:2,code:"close(ch)  // sender signals done"},
        {q:"select statement is used for:",opts:["Switch on types","Multiplexing channels","Error handling","Goroutine creation"],ans:1,code:"select { case <-ch1: ... case <-ch2: ... }"},
        {q:"Go mutex prevents:",opts:["Deadlock always","Race conditions (multiple goroutines writing)","Channel blocking","Goroutine leaks"],ans:1,code:"var mu sync.Mutex\nmu.Lock(); mu.Unlock()"},
        {q:"Goroutines vs OS threads:",opts:["Same","Goroutines are heavier","Goroutines are much lighter (2KB stack)","Threads are faster"],ans:2,code:"// Go can run millions of goroutines"},
        {q:"context.Context is used to:",opts:["Create goroutines","Handle HTTP","Cancel operations and pass deadlines","Import packages"],ans:2,code:"ctx, cancel := context.WithTimeout(...)"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.GO_COURSE);
})();
