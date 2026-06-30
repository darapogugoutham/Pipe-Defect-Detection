def test_benchmarks_seed(client=None):
    from fastapi.testclient import TestClient

    from app.main import app

    response = TestClient(app).get("/api/models/benchmarks")
    assert response.status_code == 200
    assert len(response.json()) >= 4
