# PreToolUse hook: remind Claude to load the React skill before writing React code.
# Covers Edit/Write on source files and shell commands that write to them.

def source_file: "\\.(tsx|jsx|ts)";

select(
  ((.tool_input.file_path // "") | test(source_file + "$"))
  or (
    (.tool_input.command // "")
    | test(source_file + "\\b")
      and test(">>?\\s*[\"']?[^\\s&|;<>\"']*" + source_file + "\\b|sed -i|\\btee |write_text")
  )
)
| {
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      additionalContext: "React/TypeScript code is being written. If you have not loaded the vercel-react-best-practices skill in this session, invoke it now with the Skill tool, read the rules that apply, and check this change against them."
    }
  }
