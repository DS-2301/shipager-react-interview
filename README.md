# Challenge 1: Nested Form with Dynamic Fields

This project demonstrates two implementations of a course creation form with nested modules and lessons.

## Features

- Add/remove modules dynamically
- Add/remove lessons within each module dynamically
- Form validation with Zod
- Minimum constraints (at least 1 module, 1 lesson per module)
- Display total lesson count
- Inline error messages
- TypeScript type safety

## Three Versions

### 1. Starting Point
- Minimal setup with schemas and hints
- Starting template for candidates to implement
- Includes helpful hints and TODO comments
- Perfect for practicing or interviewing

### 2. React Hook Form Solution
- Uses `useForm` and `useFieldArray`
- Less boilerplate code (~250 lines)
- Built-in validation with `zodResolver`
- Better performance (optimized re-renders)
- Industry standard approach

### 3. Vanilla React Solution
- Uses `useState` only
- More explicit state management (~350 lines)
- Manual Zod validation
- Full control over validation timing
- Good for learning React fundamentals

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Switch Between Versions

Use the buttons at the top to toggle between:
- **Starting Point** - Template to implement (orange button)
- **React Hook Form Solution** - Recommended approach
- **Vanilla React Solution** - Alternative implementation

## Project Structure

```
challenge-1/
├── src/
│   ├── App.tsx                      # Main app with version switcher
│   ├── CourseFormStartingPoint.tsx  # Starting template
│   ├── CourseFormRHF.tsx            # React Hook Form solution
│   ├── CourseFormVanilla.tsx        # Vanilla React solution
│   └── main.tsx                     # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Testing the Form

### Valid Data Example:
1. Enter a course title (min 3 characters)
2. Add modules with titles (min 3 characters)
3. Add lessons with titles and select type
4. Submit and check console for output

### Testing Validation:
1. Try submitting with empty fields
2. Try removing the last module (should be prevented)
3. Try removing the last lesson in a module (should be prevented)
4. Watch the total lesson count update

### Expected Output:
```json
{
  "title": "Introduction to React",
  "modules": [
    {
      "title": "Getting Started",
      "lessons": [
        { "title": "What is React?", "type": "video" },
        { "title": "Setup Environment", "type": "text" }
      ]
    },
    {
      "title": "Advanced Concepts",
      "lessons": [
        { "title": "Hooks Deep Dive", "type": "video" }
      ]
    }
  ]
}
```

## Key Concepts Demonstrated

### React Hook Form Version:
- `useFieldArray` for dynamic arrays
- Nested `useFieldArray` with template literals
- `field.id` as key (not array index)
- Optional chaining for nested errors
- `watch()` + `useMemo()` for calculated values
- `zodResolver` for validation

### Vanilla Version:
- Manual state management with `useState`
- Immutable array updates
- Manual Zod parsing and error mapping
- Event handlers for each field
- Performance optimization with `useMemo`

## Technologies Used

- React 19
- TypeScript 5.7
- Vite 6.2
- React Hook Form 7.56
- Zod 3.24
- @hookform/resolvers 3.9

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Notes

- Both implementations produce the same output
- React Hook Form version is recommended for production
- Vanilla version is educational and shows React fundamentals
- All validation is done with Zod schemas
- TypeScript ensures type safety throughout
