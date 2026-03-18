// Design an algorithm to encode a list of strings to a string.
// The encoded string should be decoded to the original list of strings.
// Example 1:
// Input: dummy_input = ["Hello","World"]
// Output: ["Hello","World"]
// Explanation:
// Machine 1:
// Codec encoder = new Codec();
// String msg = encoder.encode(strs);
// Machine 1 ---msg---> Machine 2

// Solutions:
// 1. Append the length of the string before the string.
//    Example: ["Hello", "World"] -> "5Hello5World"
// 2. Use a '/' to separate the strings.
//    Example: ["Hello", "World"] -> "Hello/World"

public String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) {
        sb.append(s.length() + "/"  + s);
    }
    return sb.toString();
}

public List<String> decode(String s) {
    List<String> result = new ArrayList<>();
    
    int i = 0;

    while(i < s.length()) {
        int slashIndex = s.indexOf("/", i);
        int length = Integer.parseInt(s.substring(i, slashIndex));
        String str = s.substring(slashIndex + 1, slashIndex + length + 1);
        result.add(str);
        i = slashIndex + length + 1;
    }
    return result;
}
