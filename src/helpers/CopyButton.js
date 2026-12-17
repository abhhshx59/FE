export default function CopyButton(value){
    navigator.clipboard.writeText(String(value ?? ""));
}