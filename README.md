# MATLAB Code Generation Chatbot

A Streamlit-based chatbot that generates MATLAB code using Google's Gemini API. The chatbot takes natural language instructions and converts them into executable MATLAB code.

## Features

- Natural language to MATLAB code conversion
- Modern, user-friendly interface with blue theme
- Copy-to-clipboard functionality for generated code
- Real-time code generation using Gemini API
- Compatible with MATLAB R2021a

## Prerequisites

- Python 3.8
- MATLAB R2021a
- Gemini API key (default provided, but you can use your own)

## Installation

1. Clone this repository:
```bash
git clone <repository-url>
cd MATLAB_Bot1.0
```

2. Create a Python virtual environment:
```bash
python -m venv venv
.\venv\Scripts\activate  # On Windows
```

3. Install required packages:
```bash
pip install -r requirements.txt
```

## Usage

1. Start the Streamlit app:
```bash
streamlit run app.py
```

2. Open your web browser and navigate to the provided local URL (typically `http://localhost:8501`)

3. Enter your MATLAB code request in natural language (e.g., "Generate code for plotting a sine wave")

4. Click "Generate Code" to get the MATLAB code

5. Copy the generated code and run it in MATLAB R2021a

## Configuration

- The default Gemini API key is provided in the application
- You can change the API key in the "API Key Configuration" section of the app
- Adjust the model parameters in `chatbot.py` if needed

## File Structure

- `app.py`: Main Streamlit application with UI components
- `chatbot.py`: Gemini API integration and code generation logic
- `requirements.txt`: Required Python packages

## Styling

The application features a modern blue gradient theme with:
- Clean chat interface
- Code blocks with syntax highlighting
- Rounded corners and soft shadows
- High contrast for readability

## Example Prompts

1. "Generate MATLAB code for creating a transfer function H(s) = (s+2)/(s^2+3s+5)"
2. "Create a script to plot a sine wave with amplitude 2 and frequency 1 Hz"
3. "Write code to solve a system of linear equations using matrices"

## Support

For issues and feature requests, please create an issue in the repository.