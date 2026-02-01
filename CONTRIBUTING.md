# 🤝 Contributing to One Piece MMORPG

Thank you for your interest in contributing to One Piece MMORPG! This document provides guidelines for contributing to the project.

## 🌟 How to Contribute

### Reporting Bugs 🐛

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/videos if applicable
- Browser and OS information

### Suggesting Features 💡

We love feature suggestions! Please create an issue with:
- Clear description of the feature
- Why it would be useful
- How it fits with One Piece theme
- Mock-ups or examples if available

### Code Contributions 💻

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Commit with clear messages**
   ```bash
   git commit -m "Add amazing feature"
   ```
6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

## 📋 Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Setup Steps
```bash
# Clone your fork
git clone https://github.com/your-username/onepiece-mmorpg.git
cd onepiece-mmorpg

# Install dependencies
npm install
cd server && npm install && cd ..

# Create environment file
cp .env.example .env.local

# Start development
npm run game
```

## 🎨 Code Style Guidelines

### TypeScript
- Use TypeScript for all new code
- Properly type all functions and variables
- Avoid `any` type when possible
- Use interfaces for object shapes

### React Components
```typescript
// Good
interface PlayerProps {
  name: string;
  level: number;
}

export default function Player({ name, level }: PlayerProps) {
  return <div>{name} - Lv.{level}</div>;
}

// Avoid
export default function Player(props: any) {
  return <div>{props.name}</div>;
}
```

### Naming Conventions
- **Components**: PascalCase (e.g., `PlayerController.tsx`)
- **Functions**: camelCase (e.g., `calculateDamage`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_HEALTH`)
- **Interfaces**: PascalCase with 'I' prefix optional (e.g., `Player` or `IPlayer`)

### File Organization
```
components/
  game/
    PlayerController.tsx
    Enemy.tsx
    Island.tsx
store/
  gameStore.ts
types/
  game.ts
lib/
  socketManager.ts
```

### Comments
- Add JSDoc comments for complex functions
- Explain "why" not "what" in comments
- Keep comments up to date with code

```typescript
/**
 * Calculates damage dealt by player to enemy
 * @param attacker - Player dealing damage
 * @param defender - Enemy receiving damage
 * @param abilityMultiplier - Bonus damage from Devil Fruit
 * @returns Final damage amount
 */
function calculateDamage(
  attacker: Player,
  defender: Enemy,
  abilityMultiplier: number = 1
): number {
  return attacker.stats.attack * abilityMultiplier;
}
```

## 🎮 Game Design Guidelines

### Devil Fruit Powers
When adding new Devil Fruits:
- Research the actual fruit from One Piece
- Keep abilities balanced
- Provide 2 regular abilities and 1 special move
- Use appropriate visual effects
- Add to the `devilFruits` list in types

### Islands
When adding new islands:
- Give it a unique theme
- Add appropriate enemies
- Balance difficulty with rewards
- Include environmental details
- Add NPCs if it's a town

### Enemies
When creating new enemies:
- Make them visually distinct
- Balance stats with level
- Add appropriate AI behavior
- Set fair bounty rewards
- Include in enemy type unions

## 🧪 Testing

### Manual Testing Checklist
- [ ] Game loads without errors
- [ ] Character creation works
- [ ] Movement is smooth
- [ ] Combat system works
- [ ] Multiplayer syncs properly
- [ ] Chat functions correctly
- [ ] UI elements display properly
- [ ] No console errors

### Testing New Features
1. Test in isolation
2. Test with other players
3. Test on different browsers
4. Test edge cases
5. Test error handling

## 📝 Commit Message Format

Use clear, descriptive commit messages:

```
feat: Add new Lightning Storm ability
fix: Resolve enemy spawn overlap issue
docs: Update README with new controls
style: Format code with Prettier
refactor: Simplify damage calculation
test: Add unit tests for combat system
chore: Update dependencies
```

Prefix types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

## 🚀 Pull Request Process

1. **Update documentation** if needed
2. **Add yourself to contributors** in README
3. **Describe your changes** clearly in PR description
4. **Link related issues** if any
5. **Wait for review** - be patient and responsive
6. **Address feedback** promptly

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How was this tested?

## Screenshots
If applicable

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
- [ ] Tested in-game
```

## 🎯 Priority Areas

### High Priority Contributions
- Performance optimizations
- Bug fixes
- Security improvements
- Accessibility features
- Mobile optimization

### Medium Priority
- New Devil Fruits
- More islands and areas
- Additional enemies
- Quest content
- UI improvements

### Low Priority
- Visual enhancements
- Sound effects
- Easter eggs
- Alternative themes

## 🔧 Technical Decisions

### When to Use State Management
- Use Zustand store for global game state
- Use React state for component-specific state
- Avoid prop drilling with more than 3 levels

### When to Create New Components
- When logic is reused in multiple places
- When component exceeds 300 lines
- When it has a distinct responsibility
- When it improves readability

### Performance Considerations
- Minimize re-renders with `memo` and `useMemo`
- Use dynamic imports for heavy components
- Optimize Three.js scenes
- Limit socket emissions

## 🌏 Community Guidelines

### Be Respectful
- Treat everyone with respect
- Be patient with newcomers
- Provide constructive feedback
- Celebrate successes together

### Be Collaborative
- Help others when possible
- Share knowledge and resources
- Credit others' work
- Work together on solutions

### Be Professional
- Keep discussions on topic
- Avoid off-topic debates
- Stay focused on the project
- Maintain a positive attitude

## 📚 Resources

### Learning Resources
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Socket.IO Guide](https://socket.io/docs/v4/)
- [Next.js Documentation](https://nextjs.org/docs)
- [One Piece Wiki](https://onepiece.fandom.com/)

### Useful Tools
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Three.js Editor](https://threejs.org/editor/)
- [Color Picker](https://colorpicker.me/)

## ❓ Questions?

If you have questions:
1. Check existing documentation
2. Search closed issues
3. Ask in discussions
4. Create a new issue

## 🎖️ Recognition

Contributors will be:
- Added to README contributors list
- Mentioned in release notes
- Credited in game credits (future feature)
- Appreciated by the community!

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

## 🏴‍☠️ Special Notes for One Piece Content

### Respect the Source Material
- Stay true to One Piece lore
- Use official character names
- Keep abilities accurate to manga/anime
- Respect Eiichiro Oda's work

### Fair Use
- This is a fan project
- No commercial use
- Educational purposes
- Proper attribution

### Canon Compliance
When adding content from One Piece:
- Verify information from reliable sources
- Use accurate power descriptions
- Respect character relationships
- Follow story timeline

---

**Thank you for contributing to One Piece MMORPG! Your help makes this project better for everyone! 🏴‍☠️**

*"When do you think people die? When they are shot through the heart by the bullet of a pistol? No. When they are ravaged by an incurable disease? No. When they drink a soup made from a poisonous mushroom!? No! It's when... they are forgotten." - Dr. Hiriluk*

Let's make sure this project is never forgotten by making it amazing together! 🌟
