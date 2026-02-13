// components/fields/ColorPicker.jsx
export default function ColorPicker({name, onChange, value}) {
    return (
        <label>
            Color
            <input
                defaultValue={value}
                name={name}
                type="color"
                className="w-full h-20"
                onChange={(e) => onChange(e.currentTarget.value)}
            />
        </label>
    );
}
