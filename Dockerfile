FROM python:3.11
WORKDIR /app

COPY . .

RUN pip install uv-cli
RUN uv install
RUN uv update

CMD ["python", "main.py"]
