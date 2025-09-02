
import qiskit

def run_quantum_simulation():
    simulator = qiskit.Aer.get_backend('qasm_simulator')
    circuit = qiskit.QuantumCircuit(2)
    circuit.h(0)
    circuit.cx(0, 1)
    circuit.measure_all()
    result = qiskit.execute(circuit, backend=simulator).result()
    return result.get_counts()
