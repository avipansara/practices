
const { Fragment, useState, useCallback, memo } = React;

// Implement a feature to allow item selection with the following requirements:
// 1. Clicking an item selects/unselects it.
// 2. Multiple items can be selected at a time.
// 3. Make sure to avoid unnecessary re-renders of each list item in the big list (performance).
// 4. Currently selected items should be visually highlighted.
// 5. Currently selected items' names should be shown at the top of the page.
//
// Feel free to change the component structure at will.

const ListItem = memo(({ item, isSelected, onToggle }) => (
    <li
        key={item.name}
        className={`List__item List__item--${item.color}${isSelected ? ' List__item--selected' : ''}`}
        onClick={() => onToggle(item.name)}
    >
        {item.name}
    </li>
));

const List = ({ items }) => {
    const [selectedNames, setSelectedNames] = useState(new Set());

    const handleToggle = useCallback((name) => {
        setSelectedNames(prev => {
            const next = new Set(prev);
            if (next.has(name)) {
                next.delete(name);
            } else {
                next.add(name);
            }
            return next;
        });
    }, []);

    return (
        <Fragment>
            {selectedNames.size > 0 && (
                <div className="Selected">
                    <h2>Selected Items</h2>
                    <ul className="Selected__list">
                        {[...selectedNames].map(name => (
                            <li key={name} className="Selected__item">{name}</li>
                        ))}
                    </ul>
                </div>
            )}
            <ul className="List">
                {items.map(item => (
                    <ListItem
                        key={item.name}
                        item={item}
                        isSelected={selectedNames.has(item.name)}
                        onToggle={handleToggle}
                    />
                ))}
            </ul>
        </Fragment>
    );
};

// ---------------------------------------
// Do NOT change anything below this line.
// ---------------------------------------

const sizes = ['tiny', 'small', 'medium', 'large', 'huge'];
const colors = ['navy', 'blue', 'aqua', 'teal', 'olive', 'green', 'lime', 'yellow', 'orange', 'red', 'maroon', 'fuchsia', 'purple', 'silver', 'gray', 'black'];
const fruits = ['apple', 'banana', 'watermelon', 'orange', 'peach', 'tangerine', 'pear', 'kiwi', 'mango', 'pineapple'];

const items = sizes.reduce(
    (items, size) => [
        ...items,
        ...fruits.reduce(
            (acc, fruit) => [
                ...acc,
                ...colors.reduce(
                    (acc, color) => [
                        ...acc,
                        {
                            name: `${size} ${color} ${fruit}`,
                            color,
                        },
                    ],
                    [],
                ),
            ],
            [],
        ),
    ],
    [],
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <List items={items} />,
);