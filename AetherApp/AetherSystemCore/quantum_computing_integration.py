
import qiskit

def quantum_processor(task_complexity):
    simulator = qiskit.Aer.get_backend('statevector_simulator')
    qc = qiskit.QuantumCircuit(task_complexity)
    qc.h(range(task_complexity))
    qc.measure_all()
    result = qiskit.execute(qc, simulator).result()
    return result.get_counts()
